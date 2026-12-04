<?php get_header(); ?>
<main id="obsah" class="wrap section">
    <?php while (have_posts()) : the_post(); ?>
        <article <?php post_class(); ?>><header class="intro"><p class="kicker">JK Stolárna</p><h1><?php the_title(); ?></h1></header><div class="entry-content"><?php the_content(); ?></div></article>
    <?php endwhile; ?>
</main>
<?php get_footer(); ?>
