<?php get_header(); ?>
<main id="obsah" class="wrap section gallery">
    <?php while (have_posts()) : the_post(); ?><header class="intro"><p class="kicker">Portfolio</p><h1><?php the_title(); ?></h1><div class="lead entry-content"><?php the_content(); ?></div></header><?php endwhile; ?>
    <div class="filters" aria-label="Kategorie realizací"><button type="button" aria-pressed="true" data-filter="all">Všechny realizace</button>
        <?php $terms = get_terms(array('taxonomy' => 'jk_oblast', 'hide_empty' => true)); if (!is_wp_error($terms)) : foreach ($terms as $term) : ?><button type="button" aria-pressed="false" data-filter="<?php echo esc_attr($term->slug); ?>"><?php echo esc_html($term->name); ?></button><?php endforeach; endif; ?>
    </div>
    <div class="project-list">
        <?php $projects = new WP_Query(array('post_type' => 'jk_realizace', 'post_status' => 'publish', 'posts_per_page' => -1, 'orderby' => array('menu_order' => 'ASC', 'date' => 'DESC'))); if ($projects->have_posts()) : while ($projects->have_posts()) : $projects->the_post(); $project_terms = get_the_terms(get_the_ID(), 'jk_oblast'); $category = ($project_terms && !is_wp_error($project_terms)) ? $project_terms[0]->slug : 'ostatni'; ?>
            <article <?php post_class('project'); ?> data-category="<?php echo esc_attr($category); ?>"><div class="project-copy"><p class="kicker"><?php echo esc_html(($project_terms && !is_wp_error($project_terms)) ? $project_terms[0]->name : 'Realizace'); ?></p><h2><?php the_title(); ?></h2><div class="entry-content"><?php the_excerpt(); ?></div></div>
                <div class="project-photos"><?php if (has_post_thumbnail()) : ?><button type="button" class="photo" data-photo-index="0" aria-label="Zvětšit ukázku: <?php echo esc_attr(get_the_title()); ?>"><?php the_post_thumbnail('large', array('loading' => 'lazy')); ?></button><?php endif; ?><div class="entry-content"><?php the_content(); ?></div></div>
            </article>
        <?php endwhile; wp_reset_postdata(); else : ?><p>Ukázky realizací připravujeme. Prohlédněte si zatím nabídku služeb nebo nás kontaktujte.</p><?php endif; ?>
    </div>
    <dialog aria-labelledby="galleryTitle"><div class="dialog-top"><h2 id="galleryTitle">Detail ukázky</h2><button type="button" data-close>Zavřít</button></div><figure><img alt=""><figcaption></figcaption></figure><div class="dialog-controls"><button type="button" data-prev>Předchozí</button><span aria-live="polite"></span><button type="button" data-next>Další</button></div></dialog>
</main>
<?php get_footer(); ?>
