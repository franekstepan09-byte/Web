<footer class="site-footer"><div class="wrap footer-wrap">
    <div><strong>JK Stolárna</strong><p>Zakázková výroba nábytku<br>Zlín · Uherský Brod · Brno</p></div>
    <nav aria-label="Navigace v patičce"><?php wp_nav_menu(array('theme_location' => 'footer', 'container' => false, 'fallback_cb' => 'wp_page_menu', 'menu_class' => 'menu-list')); ?></nav>
    <div><?php $footer_phone = get_theme_mod('jk_workshop_phone', '+420 777 259 582'); $footer_email = get_theme_mod('jk_workshop_email', 'jan@stolarnazlin.cz'); ?><p><a href="tel:<?php echo esc_attr(preg_replace('/[^0-9+]/', '', $footer_phone)); ?>"><?php echo esc_html($footer_phone); ?></a><br><a href="mailto:<?php echo esc_attr(sanitize_email($footer_email)); ?>"><?php echo esc_html($footer_email); ?></a><br><a href="<?php echo esc_url(home_url('/kontakt/#osobni-udaje')); ?>">Zpracování osobních údajů</a></p><p>IČO 04068351</p></div>
</div></footer>
<?php wp_footer(); ?>
</body>
</html>
