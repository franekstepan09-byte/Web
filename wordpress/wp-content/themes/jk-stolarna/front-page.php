<?php
get_header();
while (have_posts()) : the_post();
$hero_title = get_post_meta(get_the_ID(), '_jk_hero_title', true) ?: 'Nábytek na míru. Pro váš prostor.';
$hero_lead = get_post_meta(get_the_ID(), '_jk_hero_lead', true) ?: 'Navrhujeme, vyrábíme a montujeme kuchyně i nábytek pro každý den.';
?>
<main id="obsah">
    <section class="hero hero-enter"><div class="hero-text"><p class="kicker">Zlín · Uherský Brod · Brno</p><h1><?php echo esc_html($hero_title); ?></h1><p class="lead"><?php echo esc_html($hero_lead); ?></p><div class="actions"><a class="button light" href="<?php echo esc_url(home_url('/kontakt/#poptavka')); ?>">Nezávazná poptávka</a><a class="button ghost" href="<?php echo esc_url(home_url('/realizace/')); ?>">Prohlédnout realizace</a></div></div>
        <?php if (has_post_thumbnail()) : ?><figure><?php the_post_thumbnail('large', array('alt' => 'Kuchyně na míru od JK Stolárny', 'fetchpriority' => 'high')); ?><figcaption>Ukázka zakázkové výroby</figcaption></figure><?php else : ?><figure><img src="https://impro.usercontent.one/appid/webglobe-czWsb/domain/stolarnazlin.cz/media/stolarnazlin.cz/onewebmedia/Modern%C3%AD%20kuchyn%C4%9B%20s%20n%C3%A1mo%C5%99nick%C3%BDm%20ostr%C5%AFvkem%20asi%20FINAL.png?withoutEnlargement&amp;resize=1500&amp;quality=85" alt="Kuchyně s námořnickým ostrůvkem od JK Stolárny" fetchpriority="high" decoding="async"><figcaption>Ukázka zakázkové výroby</figcaption></figure><?php endif; ?>
    </section>
    <article class="wrap section entry-content"><?php the_content(); ?></article>
    <section class="wrap section"><p class="kicker">Co vyrábíme</p><h2>Od kuchyně po předsíň</h2><div class="cards">
        <?php $services = get_posts(array('post_type' => 'jk_sluzba', 'post_status' => 'publish', 'numberposts' => 3, 'orderby' => 'menu_order title', 'order' => 'ASC')); foreach ($services as $service) : ?>
            <article><?php if (has_post_thumbnail($service->ID)) : ?><a href="<?php echo esc_url(get_permalink($service)); ?>"><?php echo get_the_post_thumbnail($service->ID, 'medium_large', array('loading' => 'lazy')); ?></a><?php elseif (get_post_meta($service->ID, '_jk_fallback_image_url', true)) : ?><a href="<?php echo esc_url(get_permalink($service)); ?>"><img src="<?php echo esc_url(get_post_meta($service->ID, '_jk_fallback_image_url', true)); ?>" alt="<?php echo esc_attr(get_the_title($service)); ?>" loading="lazy" decoding="async"></a><?php endif; ?><h3><?php echo esc_html(get_the_title($service)); ?></h3><p><?php echo esc_html(jk_stolarna_excerpt($service->ID)); ?></p><a class="button outline" href="<?php echo esc_url(get_permalink($service)); ?>">O službě</a></article>
        <?php endforeach; ?>
    </div></section>
    <section class="band"><div class="wrap split"><div><h2>Co pro vás můžeme vyrobit?</h2><p>Pošlete nám představu o prostoru, materiálech nebo termínu.</p></div><a class="button light" href="<?php echo esc_url(home_url('/kontakt/#poptavka')); ?>">Nezávazná poptávka</a></div></section>
</main>
<?php endwhile; get_footer(); ?>
