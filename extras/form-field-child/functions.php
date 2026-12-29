<?php
/**
 * Load the child theme stylesheet; the parent block theme manages its own styles.
 */
function form_field_child_enqueue_styles() {
    wp_enqueue_style(
        'form-field-child',
        get_stylesheet_uri(),
        array(),
        wp_get_theme()->get( 'Version' )
    );
}
add_action( 'wp_enqueue_scripts', 'form_field_child_enqueue_styles' );
