<?php get_header(); ?>
<main id="obsah" class="wrap section">
    <?php while (have_posts()) : the_post(); ?><header class="intro"><p class="kicker">Zakázková výroba</p><h1><?php the_title(); ?></h1><div class="lead entry-content"><?php the_content(); ?></div></header><?php endwhile; ?>
    <section class="section"><h2>Co pro vás vyrobíme</h2><div class="cards">
        <?php $services = get_posts(array('post_type' => 'jk_sluzba', 'post_status' => 'publish', 'numberposts' => -1, 'orderby' => 'menu_order title', 'order' => 'ASC')); foreach ($services as $service) : ?>
            <article class="service-card" id="sluzba-<?php echo esc_attr($service->post_name); ?>"><?php if (has_post_thumbnail($service->ID)) : ?><?php echo get_the_post_thumbnail($service->ID, 'medium_large', array('loading' => 'lazy')); ?><?php elseif (get_post_meta($service->ID, '_jk_fallback_image_url', true)) : ?><img src="<?php echo esc_url(get_post_meta($service->ID, '_jk_fallback_image_url', true)); ?>" alt="<?php echo esc_attr(get_the_title($service)); ?>" loading="lazy" decoding="async"><?php endif; ?><h3><?php echo esc_html(get_the_title($service)); ?></h3><p><?php echo esc_html(jk_stolarna_excerpt($service->ID)); ?></p><a class="button outline" href="<?php echo esc_url(add_query_arg('zakazka', $service->ID, home_url('/kontakt/#poptavka'))); ?>">Poptat službu</a></article>
        <?php endforeach; ?>
    </div></section>
    <section class="short-process"><div class="section"><p class="kicker">Průběh zakázky</p><h2>Od prvního náčrtu po montáž</h2><ol class="steps"><li><h3>Poptávka a konzultace</h3><p>Popište nám záměr, místo realizace a termín.</p></li><li><h3>Zaměření a kalkulace</h3><p>Probereme dispozici, materiály a rozpočet.</p></li><li><h3>Návrh a výroba</h3><p>Doladíme detaily a pustíme se do výroby.</p></li><li><h3>Montáž a předání</h3><p>Hotovou zakázku s vámi projdeme.</p></li></ol></div></section>
</main>
<?php get_footer(); ?>
