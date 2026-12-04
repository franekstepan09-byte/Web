<?php
/**
 * Plugin Name: JK Stolárna – obsah a poptávky
 * Description: Správa služeb a realizací a bezpečné zpracování poptávkového formuláře pro šablonu JK Stolárna.
 * Version: 1.0.0
 * Requires at least: 6.4
 * Requires PHP: 8.0
 * Text Domain: jk-stolarna
 */
if (!defined('ABSPATH')) { exit; }

function jk_stolarna_register_content() {
    register_post_type('jk_sluzba', array(
        'labels' => array('name' => 'Služby', 'singular_name' => 'Služba', 'add_new_item' => 'Přidat službu', 'edit_item' => 'Upravit službu', 'menu_name' => 'Služby'),
        'public' => true, 'show_in_rest' => true, 'has_archive' => false, 'menu_icon' => 'dashicons-hammer',
        'supports' => array('title', 'editor', 'excerpt', 'thumbnail', 'page-attributes'),
        'rewrite' => array('slug' => 'nabidka', 'with_front' => false)
    ));
    register_post_type('jk_realizace', array(
        'labels' => array('name' => 'Realizace', 'singular_name' => 'Realizace', 'add_new_item' => 'Přidat realizaci', 'edit_item' => 'Upravit realizaci', 'menu_name' => 'Realizace'),
        'public' => true, 'show_in_rest' => true, 'has_archive' => false, 'menu_icon' => 'dashicons-format-gallery',
        'supports' => array('title', 'editor', 'excerpt', 'thumbnail', 'page-attributes'),
        'rewrite' => array('slug' => 'ukazka', 'with_front' => false)
    ));
    register_taxonomy('jk_oblast', array('jk_realizace'), array(
        'labels' => array('name' => 'Kategorie realizací', 'singular_name' => 'Kategorie realizace', 'menu_name' => 'Kategorie'),
        'public' => true, 'show_in_rest' => true, 'hierarchical' => true,
        'rewrite' => array('slug' => 'typ-nabytku', 'with_front' => false)
    ));
}
add_action('init', 'jk_stolarna_register_content');

function jk_stolarna_flush_rewrites() {
    jk_stolarna_register_content();
    flush_rewrite_rules();
    jk_stolarna_seed_starter_content();
}
register_activation_hook(__FILE__, 'jk_stolarna_flush_rewrites');
register_deactivation_hook(__FILE__, 'flush_rewrite_rules');

function jk_stolarna_image_url($file, $width = 1100) {
    $base = 'https://impro.usercontent.one/appid/webglobe-czWsb/domain/stolarnazlin.cz/media/stolarnazlin.cz/onewebmedia/';
    return $base . rawurlencode($file . '.png') . '?withoutEnlargement&resize=' . absint($width) . '&quality=85';
}

function jk_stolarna_seed_starter_content() {
    $pages = array(
        'uvod' => array('Úvod', 'Zakázková výroba nábytku začíná společným návrhem. Přizpůsobíme řešení dispozici prostoru, vybraným materiálům i tomu, jak budete nábytek každý den používat.\n\nVe Zlíně připravujeme návrhy a vizualizace. Vlastní výroba probíhá v dílně v Uherském Brodě; montujeme ve Zlíně, Uherském Brodě, Brně a okolí.'),
        'sluzby' => array('Služby', 'Nábytek navrhujeme podle dispozice a toho, jak prostor používáte. Postaráme se o výrobu i montáž. Podle potřeby připravíme návrh ve 3D a před výrobou společně doladíme materiály i detaily.'),
        'realizace' => array('Realizace', 'Vybrané ukázky zakázkového nábytku a detailů, které přizpůsobujeme prostoru i každodennímu používání. Fotografie zachycují realizace zveřejněné na původním webu; před spuštěním prosím potvrďte jejich aktuálnost a právo k užití.'),
        'o-nas' => array('O nás', 'Návrhy vznikají ve Zlíně, nábytek vyrábíme v naší dílně v Uherském Brodě. Irena Kutějová připravuje návrhy a 3D vizualizace. Jan Kutěj zajišťuje výrobu. Společně s vámi řešíme dispozici, materiál i detaily, které ovlivní každodenní užívání.'),
        'kontakt' => array('Kontakt', 'Pro návrh se ozvěte do zlínské kanceláře. Otázky k výrobě zodpovíme přímo v dílně. Návštěvu si prosím domluvte předem.')
    );
    $front_id = 0;
    foreach ($pages as $slug => $data) {
        $copy = str_replace('\\n', ' ', $data[1]);
        $existing = get_page_by_path($slug, OBJECT, 'page');
        if ($existing) { $page_id = $existing->ID; }
        else {
            $page_id = wp_insert_post(wp_slash(array('post_type' => 'page', 'post_status' => 'publish', 'post_title' => $data[0], 'post_name' => $slug, 'post_excerpt' => $copy, 'post_content' => '<!-- wp:paragraph --><p>' . esc_html($copy) . '</p><!-- /wp:paragraph -->')), true);
            if (is_wp_error($page_id)) { continue; }
        }
        if ($slug === 'uvod') { $front_id = (int) $page_id; }
    }
    if ($front_id && !get_option('page_on_front')) {
        update_option('show_on_front', 'page');
        update_option('page_on_front', $front_id);
    }

    $services = array(
        array('kuchyne', 'Kuchyně', 'Kompaktní pracovní desku doplňuje dřez se spodní montáží a profilové úchyty. Béžové a šedé tóny propojují pracovní plochu s obkladem.', 'KUCHYŇ 1 s kompaktní deskou a spodní montáž dřezu'),
        array('koupelny', 'Koupelnový nábytek', 'Umyvadlová skříňka kombinuje odolný laminát v dekoru dřeva s bezúchytkovým otevíráním. Stejná povrchová úprava na korpusové liště sjednocuje vzhled celku.', 'Moderní dubová koupelnová skříňka se světlým umyvadlem'),
        array('pokoje', 'Dětské pokoje', 'Vyvýšená lůžka uvolňují místo pro hraní a čtení. Ve schůdcích je integrovaná knihovnička, pod postelí zůstává prostor na hračky a školní potřeby.', 'Útulná safari bunkrová ložnice'),
        array('interiery', 'Interiérové prvky', 'Zakázkový nábytek a interiérové prvky přizpůsobíme rozměrům, účelu i vybraným dekorům.', ''),
        array('predsine', 'Vstupní prostory', 'Úložný prostor do předsíně navrhneme podle dostupné hloubky, výšky a způsobu každodenního používání.', '')
    );
    $service_ids = array();
    foreach ($services as $order => $service) {
        $post = get_page_by_path($service[0], OBJECT, 'jk_sluzba');
        if (!$post) {
            $id = wp_insert_post(wp_slash(array('post_type' => 'jk_sluzba', 'post_status' => 'publish', 'post_title' => $service[1], 'post_name' => $service[0], 'post_excerpt' => $service[2], 'post_content' => '<!-- wp:paragraph --><p>' . esc_html($service[2]) . '</p><!-- /wp:paragraph -->', 'menu_order' => $order)), true);
            if (is_wp_error($id)) { continue; }
        } else { $id = $post->ID; }
        $service_ids[$service[0]] = (int) $id;
        if ($service[3] && !get_post_meta($id, '_jk_fallback_image_url', true)) { update_post_meta($id, '_jk_fallback_image_url', jk_stolarna_image_url($service[3], 900)); }
    }

    $projects = array(
        array('kuchyne', 'Kuchyň', 'Kuchyň pro mladou rodinu', 'Dřez osazený zespodu vytváří pracovní plochu bez vystouplého lemu.', array('KUCHYŇ 1 s kompaktní deskou a spodní montáž dřezu', 'KUCHYŇ 2 detail rohové vykrývky', 'KUCHYŇ 3 kompaktní deska a detail rohu u vestavěné trouby', 'KUCHYŇ 4 designové vyřešení rohu', 'KUCHYŇ 5 LED osvětlení')),
        array('koupelny', 'Koupelny', 'Koupelna v dubovém dekoru', 'Na skříňce i korpusové liště navazuje stejný dekor. Čela bez viditelných úchytek nechávají vyniknout kresbu dřeva.', array('Moderní dubová koupelnová skříňka se světlým umyvadlem', 'Minimalist béžová koupelna s dubovou skříňkou')),
        array('pokoje', 'Dětské pokoje', 'Domečková postel s úložným prostorem', 'Schůdky slouží zároveň jako knihovnička. Využívají tak místo, které by jinak zabral jen přístup k lůžku.', array('Útulná safari bunkrová ložnice', 'Minimalistický růžový knižní koutek'))
    );
    foreach ($projects as $project) {
        $slug = sanitize_title($project[2]);
        $post = get_page_by_path($slug, OBJECT, 'jk_realizace');
        if ($post) { continue; }
        $images = '';
        foreach ($project[4] as $index => $file) {
            $url = esc_url(jk_stolarna_image_url($file, $index === 0 ? 1050 : 700));
            $alt = esc_attr($file);
            $images .= '<!-- wp:image {"sizeSlug":"large"} --><figure class="wp-block-image size-large"><img src="' . $url . '" alt="' . $alt . '" loading="lazy" decoding="async"/></figure><!-- /wp:image -->';
        }
        $content = '<!-- wp:paragraph --><p>' . esc_html($project[3]) . '</p><!-- /wp:paragraph -->' . $images;
        $id = wp_insert_post(wp_slash(array('post_type' => 'jk_realizace', 'post_status' => 'publish', 'post_title' => $project[2], 'post_name' => $slug, 'post_excerpt' => $project[3], 'post_content' => $content)), true);
        if (!is_wp_error($id)) {
            $term = term_exists($project[1], 'jk_oblast');
            if (!$term) { $term = wp_insert_term($project[1], 'jk_oblast'); }
            if (!is_wp_error($term)) {
                $term_id = is_array($term) ? (int) $term['term_id'] : (int) $term;
                if ($term_id) { wp_set_object_terms($id, array($term_id), 'jk_oblast'); }
            }
        }
    }
}

function jk_stolarna_render_inquiry_form() {
    $services = get_posts(array('post_type' => 'jk_sluzba', 'post_status' => 'publish', 'numberposts' => 50, 'orderby' => 'menu_order title', 'order' => 'ASC'));
    $notice = isset($_GET['jk_poptavka']) ? sanitize_key(wp_unslash($_GET['jk_poptavka'])) : '';
    $selected = isset($_GET['zakazka']) ? absint($_GET['zakazka']) : 0;
    ob_start();
    if ($notice === 'sent') { echo '<p class="inquiry-notice" role="status">' . esc_html__('Děkujeme. Poptávka byla odeslána.', 'jk-stolarna') . '</p>'; }
    if ($notice === 'error') { echo '<p class="inquiry-notice" role="alert">' . esc_html__('Poptávku se nepodařilo odeslat. Zkuste to znovu nebo nám zavolejte.', 'jk-stolarna') . '</p>'; }
    ?>
    <form id="poptavka" class="jk-inquiry-form" action="<?php echo esc_url(admin_url('admin-post.php')); ?>" method="post">
        <input type="hidden" name="action" value="jk_stolarna_inquiry">
        <?php wp_nonce_field('jk_stolarna_inquiry', 'jk_nonce'); ?>
        <label>Jméno a příjmení <input name="name" autocomplete="name" required maxlength="100"></label>
        <label>E-mail <input name="email" type="email" autocomplete="email" required maxlength="254"></label>
        <label>Telefon (nepovinné) <input name="phone" type="tel" autocomplete="tel" maxlength="30"></label>
        <label>Typ zakázky
            <select name="service" required><option value="">Vyberte typ zakázky</option>
                <?php foreach ($services as $service) : ?><option value="<?php echo esc_attr($service->ID); ?>" <?php selected($selected, $service->ID); ?>><?php echo esc_html($service->post_title); ?></option><?php endforeach; ?>
                <option value="jine">Jiná zakázka</option>
            </select>
        </label>
        <label>Předpokládaný termín (nepovinné) <input name="term" maxlength="80"></label>
        <label>Popis požadavku <textarea name="message" rows="5" required minlength="10" maxlength="3000"></textarea></label>
        <div class="jk-honeypot" aria-hidden="true"><label>Webová adresa <input name="website" tabindex="-1" autocomplete="off"></label></div>
        <p class="small">Odesláním formuláře žádáte o kontaktování ohledně zakázky. <a href="#osobni-udaje">Informace o zpracování osobních údajů</a></p>
        <button class="button" type="submit">Odeslat poptávku</button>
    </form>
    <?php
    return ob_get_clean();
}
add_shortcode('jk_poptavka', 'jk_stolarna_render_inquiry_form');

function jk_stolarna_inquiry_redirect($state) {
    $referer = wp_get_referer();
    $target = $referer ? wp_validate_redirect($referer, home_url('/kontakt/')) : home_url('/kontakt/');
    $target = preg_replace('/#.*$/', '', $target);
    $target = remove_query_arg('jk_poptavka', $target);
    $target = add_query_arg('jk_poptavka', $state, $target);
    wp_safe_redirect($target . '#poptavka');
    exit;
}

function jk_stolarna_post_value($key) {
    if (!isset($_POST[$key]) || !is_string($_POST[$key])) { return ''; }
    return wp_unslash($_POST[$key]);
}

function jk_stolarna_handle_inquiry() {
    $nonce = sanitize_text_field(jk_stolarna_post_value('jk_nonce'));
    if (!$nonce || !wp_verify_nonce($nonce, 'jk_stolarna_inquiry')) {
        jk_stolarna_inquiry_redirect('error');
    }
    if (jk_stolarna_post_value('website') !== '') { jk_stolarna_inquiry_redirect('sent'); }

    $ip = isset($_SERVER['REMOTE_ADDR']) ? sanitize_text_field(wp_unslash($_SERVER['REMOTE_ADDR'])) : 'unknown';
    $rate_key = 'jk_inquiry_' . hash_hmac('sha256', $ip, wp_salt('auth'));
    $attempts = (int) get_transient($rate_key);
    if ($attempts >= 5) { jk_stolarna_inquiry_redirect('error'); }
    set_transient($rate_key, $attempts + 1, 15 * MINUTE_IN_SECONDS);

    $name = sanitize_text_field(jk_stolarna_post_value('name'));
    $email = sanitize_email(jk_stolarna_post_value('email'));
    $phone = sanitize_text_field(jk_stolarna_post_value('phone'));
    $service_id = sanitize_text_field(jk_stolarna_post_value('service'));
    $term = sanitize_text_field(jk_stolarna_post_value('term'));
    $message = sanitize_textarea_field(jk_stolarna_post_value('message'));
    $service = $service_id === 'jine' ? 'Jiná zakázka' : '';
    if (!$service && ctype_digit($service_id) && get_post_type((int) $service_id) === 'jk_sluzba' && get_post_status((int) $service_id) === 'publish') {
        $service = get_the_title((int) $service_id);
    }
    $phone_digits = preg_replace('/\D/', '', $phone);
    if (strlen($name) < 2 || strlen($name) > 100 || !is_email($email) || strlen($email) > 254 || ($phone && (!preg_match('/^\+?[\d\s().-]+$/', $phone) || strlen($phone_digits) < 9 || strlen($phone_digits) > 15)) || !$service || strlen($message) < 10 || strlen($message) > 3000 || strlen($term) > 80) {
        jk_stolarna_inquiry_redirect('error');
    }

    $to = sanitize_email(get_option('admin_email'));
    $subject = sprintf('Nová poptávka z webu – %s', $service);
    $body = "Jméno: {$name}\nE-mail: {$email}\nTelefon: " . ($phone ?: 'neuveden') . "\nTyp zakázky: {$service}\nTermín: " . ($term ?: 'neuveden') . "\n\nPopis:\n{$message}";
    $headers = array('Reply-To: ' . $name . ' <' . $email . '>');
    $sent = $to && wp_mail($to, $subject, $body, $headers);
    jk_stolarna_inquiry_redirect($sent ? 'sent' : 'error');
}
add_action('admin_post_nopriv_jk_stolarna_inquiry', 'jk_stolarna_handle_inquiry');
add_action('admin_post_jk_stolarna_inquiry', 'jk_stolarna_handle_inquiry');

function jk_stolarna_admin_notice() {
    if (!current_user_can('manage_options')) { return; }
    $email = sanitize_email(get_option('admin_email'));
    if (!$email) { echo '<div class="notice notice-warning"><p>Pro příjem poptávek nastavte platnou e-mailovou adresu webu v Nastavení → Obecné.</p></div>'; }
}
add_action('admin_notices', 'jk_stolarna_admin_notice');
