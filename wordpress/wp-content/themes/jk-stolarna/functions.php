<?php
if (!defined('ABSPATH')) { exit; }

function jk_stolarna_setup() {
    load_theme_textdomain('jk-stolarna', get_template_directory() . '/languages');
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo', array('height' => 100, 'width' => 240, 'flex-height' => true, 'flex-width' => true));
    add_theme_support('responsive-embeds');
    add_theme_support('wp-block-styles');
    add_theme_support('align-wide');
    register_nav_menus(array('primary' => 'Hlavní navigace', 'footer' => 'Navigace v patičce'));
    add_post_type_support('page', 'excerpt');
}
add_action('after_setup_theme', 'jk_stolarna_setup');

function jk_stolarna_customize_register($customize) {
    $customize->add_section('jk_stolarna_business', array('title' => 'JK Stolárna – kontakty a soukromí', 'priority' => 35));
    $fields = array(
        'jk_office_address' => array('Adresa kanceláře', 'Benešovo nábřeží 2805, Zlín', 'text'),
        'jk_office_phone' => array('Telefon kanceláře', '+420 777 059 582', 'text'),
        'jk_office_email' => array('E-mail kanceláře', 'irena@stolarnazlin.cz', 'email'),
        'jk_workshop_address' => array('Adresa dílny', 'Stolařská 1079, Uherský Brod', 'text'),
        'jk_workshop_phone' => array('Telefon dílny', '+420 777 259 582', 'text'),
        'jk_workshop_email' => array('E-mail dílny', 'jan@stolarnazlin.cz', 'email'),
        'jk_privacy_text' => array('Informace o zpracování osobních údajů', 'Údaje z poptávky slouží k odpovědi a k přípravě případné zakázky. Před spuštěním doplňte skutečného poskytovatele e-mailové služby, právní základ zpracování a dobu uchování podle skutečného nastavení služby.', 'textarea')
    );
    foreach ($fields as $key => $field) {
        $customize->add_setting($key, array('default' => $field[1], 'sanitize_callback' => $field[2] === 'email' ? 'sanitize_email' : ($field[2] === 'textarea' ? 'sanitize_textarea_field' : 'sanitize_text_field'), 'transport' => 'refresh'));
        $customize->add_control($key, array('section' => 'jk_stolarna_business', 'label' => $field[0], 'type' => $field[2]));
    }
}
add_action('customize_register', 'jk_stolarna_customize_register');

function jk_stolarna_front_page_metabox($post) {
    if ($post && (int) get_option('page_on_front') === (int) $post->ID) {
        add_meta_box('jk_stolarna_hero', 'Texty úvodní fotografie', 'jk_stolarna_render_front_page_metabox', 'page', 'normal', 'high');
    }
}
add_action('add_meta_boxes_page', 'jk_stolarna_front_page_metabox');

function jk_stolarna_render_front_page_metabox($post) {
    wp_nonce_field('jk_stolarna_save_hero', 'jk_stolarna_hero_nonce');
    $title = get_post_meta($post->ID, '_jk_hero_title', true);
    $lead = get_post_meta($post->ID, '_jk_hero_lead', true);
    echo '<p><label for="jk-hero-title">Hlavní nadpis</label><input id="jk-hero-title" class="widefat" name="jk_hero_title" type="text" maxlength="120" value="' . esc_attr($title) . '"></p>';
    echo '<p><label for="jk-hero-lead">Krátký úvodní text</label><textarea id="jk-hero-lead" class="widefat" name="jk_hero_lead" rows="3" maxlength="240">' . esc_textarea($lead) . '</textarea></p>';
    echo '<p>Hlavní fotografii nastavíte jako náhledový obrázek této stránky.</p>';
}

function jk_stolarna_save_front_page_metabox($post_id) {
    if (!isset($_POST['jk_stolarna_hero_nonce']) || !is_string($_POST['jk_stolarna_hero_nonce'])) { return; }
    if (!wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['jk_stolarna_hero_nonce'])), 'jk_stolarna_save_hero')) { return; }
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) { return; }
    if (wp_is_post_revision($post_id) || !current_user_can('edit_page', $post_id)) { return; }
    foreach (array('jk_hero_title' => '_jk_hero_title', 'jk_hero_lead' => '_jk_hero_lead') as $field => $meta_key) {
        if (isset($_POST[$field]) && is_string($_POST[$field])) {
            $value = sanitize_text_field(wp_unslash($_POST[$field]));
            if ($value === '') { delete_post_meta($post_id, $meta_key); }
            else { update_post_meta($post_id, $meta_key, $value); }
        }
    }
}
add_action('save_post_page', 'jk_stolarna_save_front_page_metabox');

function jk_stolarna_meta_description() {
    if (is_singular()) {
        $post_id = get_queried_object_id();
        $description = get_the_excerpt($post_id);
        if (!$description) { $description = wp_trim_words(wp_strip_all_tags(get_post_field('post_content', $post_id)), 28); }
    } elseif (is_front_page()) {
        $description = 'Zakázková výroba kuchyní a nábytku na míru. Návrh, výroba a montáž ve Zlíně, Uherském Brodě a okolí.';
    } else {
        $description = 'Zakázková výroba nábytku na míru od JK Stolárny. Prohlédněte si služby a realizace nebo nám pošlete nezávaznou poptávku.';
    }
    $description = trim(preg_replace('/\s+/', ' ', (string) $description));
    if (!$description) { $description = 'Zakázková výroba nábytku na míru od JK Stolárny ve Zlíně a Uherském Brodě.'; }
    echo '<meta name="description" content="' . esc_attr($description) . '">' . "\n";
    echo '<meta property="og:locale" content="cs_CZ"><meta property="og:type" content="website"><meta property="og:site_name" content="' . esc_attr(get_bloginfo('name')) . '"><meta property="og:title" content="' . esc_attr(wp_get_document_title()) . '"><meta property="og:description" content="' . esc_attr($description) . '">' . "\n";
    if (is_singular() && has_post_thumbnail()) {
        $social_image = wp_get_attachment_image_url(get_post_thumbnail_id(), 'large');
        if ($social_image) { echo '<meta property="og:image" content="' . esc_url($social_image) . '">' . "\n"; }
    }
}
add_action('wp_head', 'jk_stolarna_meta_description', 2);

function jk_stolarna_business_schema() {
    if (!is_front_page()) { return; }
    $schema = array(
        '@context' => 'https://schema.org', '@type' => 'HomeAndConstructionBusiness',
        'name' => get_bloginfo('name'), 'url' => home_url('/'), 'telephone' => preg_replace('/[^0-9+]/', '', get_theme_mod('jk_office_phone', '+420 777 059 582')),
        'email' => sanitize_email(get_theme_mod('jk_office_email', 'irena@stolarnazlin.cz')), 'taxID' => '04068351',
        'address' => array('@type' => 'PostalAddress', 'streetAddress' => get_theme_mod('jk_office_address', 'Benešovo nábřeží 2805, Zlín'), 'addressLocality' => 'Zlín', 'addressCountry' => 'CZ'),
        'areaServed' => array('Zlín', 'Uherský Brod', 'Brno')
    );
    echo '<script type="application/ld+json">' . wp_json_encode($schema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . '</script>' . "\n";
}
add_action('wp_head', 'jk_stolarna_business_schema', 20);

function jk_stolarna_assets() {
    $version = wp_get_theme()->get('Version');
    wp_enqueue_style('jk-stolarna-style', get_stylesheet_uri(), array(), $version);
    wp_enqueue_script('jk-stolarna-script', get_template_directory_uri() . '/assets/site.js', array(), $version, true);
    wp_localize_script('jk-stolarna-script', 'jkStolarna', array(
        'ajaxUrl' => admin_url('admin-post.php'),
        'nonce' => wp_create_nonce('jk_stolarna_inquiry'),
        'sent' => 'Děkujeme. Poptávka byla odeslána.',
        'failed' => 'Poptávku se nepodařilo odeslat. Zkuste to znovu nebo nám zavolejte.'
    ));
}
add_action('wp_enqueue_scripts', 'jk_stolarna_assets');

function jk_stolarna_body_class($classes) {
    if (is_page('realizace')) { $classes[] = 'jk-gallery-page'; }
    return $classes;
}
add_filter('body_class', 'jk_stolarna_body_class');

function jk_stolarna_excerpt($post_id) {
    $excerpt = get_the_excerpt($post_id);
    if ($excerpt) { return $excerpt; }
    return wp_trim_words(wp_strip_all_tags(get_post_field('post_content', $post_id)), 28);
}
