<?php
/**
 * Plugin Name: Form & Field Collection
 * Description: Responsive shortcode for a curated list of published WooCommerce products.
 * Version: 1.1.0
 * License: MIT
 */
defined( 'ABSPATH' ) || exit;
function ff_portfolio_collection_shortcode( $atts ) {
    if ( ! function_exists( 'wc_get_products' ) ) {
        return '<p>' . esc_html__( 'Activate WooCommerce to display products.', 'form-field' ) . '</p>';
    }
    $atts = shortcode_atts( array( 'limit' => 4, 'category' => '', 'columns' => 4 ), $atts, 'form_field_collection' );
    $limit = max( 1, min( 12, absint( $atts['limit'] ) ) );
    $columns = in_array( absint( $atts['columns'] ), array( 2, 3, 4 ), true ) ? absint( $atts['columns'] ) : 4;
    $args = array( 'status' => 'publish', 'visibility' => 'visible', 'limit' => $limit, 'orderby' => 'date', 'order' => 'DESC' );
    $category = sanitize_title( $atts['category'] );
    if ( '' !== $category ) {
        $args['category'] = array( $category );
    }
    $products = wc_get_products( $args );
    if ( empty( $products ) ) {
        return '<p>' . esc_html__( 'No products found.', 'form-field' ) . '</p>';
    }
    wp_enqueue_style( 'ff-portfolio-grid', plugin_dir_url( __FILE__ ) . 'grid.css', array(), '1.1.0' );
    ob_start();
    echo '<div class="ff-portfolio-grid ff-columns-' . esc_attr( $columns ) . '">';
    foreach ( $products as $product ) {
        echo '<article><a href="' . esc_url( get_permalink( $product->get_id() ) ) . '">';
        echo wp_kses_post( $product->get_image( 'woocommerce_thumbnail', array( 'loading' => 'lazy' ) ) );
        echo '<h3>' . esc_html( $product->get_name() ) . '</h3></a><p>' . wp_kses_post( $product->get_price_html() ) . '</p>';
        if ( ! $product->is_in_stock() ) {
            echo '<p class="ff-stock">' . esc_html__( 'Sold out', 'form-field' ) . '</p>';
        }
        echo '</article>';
    }
    echo '</div>';
    return ob_get_clean();
}
add_shortcode( 'form_field_collection', 'ff_portfolio_collection_shortcode' );
