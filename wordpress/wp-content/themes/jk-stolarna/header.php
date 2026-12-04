<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip" href="#obsah">Přeskočit na obsah</a>
<header class="site-header"><div class="wrap top">
    <a class="brand" href="<?php echo esc_url(home_url('/')); ?>" aria-label="JK Stolárna, úvod">
        <?php $logo_id = get_theme_mod('custom_logo'); if ($logo_id) { echo wp_get_attachment_image($logo_id, 'full', false, array('alt' => '', 'decoding' => 'async')); } else { ?><img src="https://impro.usercontent.one/appid/webglobe-czWsb/domain/stolarnazlin.cz/media/stolarnazlin.cz/onewebmedia/JK_STOLARNA_logo_pruhledne_200x100___serialized1.png?withoutEnlargement&amp;resize=200&amp;quality=85" alt="" width="200" height="100" decoding="async"><?php } ?>
        <span>JK Stolárna</span>
    </a>
    <button type="button" class="menu" aria-controls="hlavni-menu" aria-expanded="false">Otevřít nabídku</button>
    <nav id="hlavni-menu" aria-label="Hlavní navigace">
        <?php wp_nav_menu(array('theme_location' => 'primary', 'container' => false, 'fallback_cb' => 'wp_page_menu', 'menu_class' => 'menu-list')); ?>
        <a class="button" href="<?php echo esc_url(home_url('/kontakt/#poptavka')); ?>">Nezávazná poptávka</a>
    </nav>
</div></header>
