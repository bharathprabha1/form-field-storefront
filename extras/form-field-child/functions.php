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

/** Original editor-selectable button style; avoids modifying the parent theme. */
function form_field_register_editor_styles() {
    register_block_style( 'core/button', array(
        'name'  => 'form-field-outline',
        'label' => __( 'Field outline', 'form-field-child' ),
    ) );
}
add_action( 'init', 'form_field_register_editor_styles' );
