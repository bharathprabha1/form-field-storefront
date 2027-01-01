<?php
/**
 * Run inside an isolated WordPress + WooCommerce install using wp eval-file.
 */
function ff_require( $condition, $message ) {
    if ( ! $condition ) {
        throw new RuntimeException( $message );
    }
    echo "PASS: " . $message . PHP_EOL;
}
ff_require( function_exists( 'wc_get_products' ), 'WooCommerce loaded' );
ff_require( shortcode_exists( 'form_field_collection' ), 'Custom shortcode registered' );
ff_require( get_stylesheet() === 'form-field-child', 'Child theme activated' );
ff_require( get_template() === 'twentytwentyfive', 'Correct parent theme' );
ff_require( strpos( do_shortcode( '[form_field_collection]' ), 'No products found.' ) !== false, 'Empty product state' );

$term = wp_insert_term( 'Field accessories', 'product_cat', array( 'slug' => 'field-accessories' ) );
ff_require( ! is_wp_error( $term ), 'Test category created' );
foreach ( array( 'Field Test Tote', 'Field Test Tee' ) as $name ) {
    $product = new WC_Product_Simple();
    $product->set_name( $name );
    $product->set_regular_price( '38' );
    $product->set_status( 'publish' );
    $product->set_catalog_visibility( 'visible' );
    if ( 'Field Test Tote' === $name ) {
        $product->set_category_ids( array( (int) $term['term_id'] ) );
        $product->set_stock_status( 'outofstock' );
    }
    $product->save();
}
$output = do_shortcode( '[form_field_collection limit="4"]' );
ff_require( strpos( $output, 'ff-portfolio-grid' ) !== false, 'Responsive grid markup rendered' );
ff_require( strpos( $output, 'Field Test Tote' ) !== false && strpos( $output, 'Field Test Tee' ) !== false, 'Both real WooCommerce products rendered' );
ff_require( substr_count( do_shortcode( '[form_field_collection limit="1"]' ), '<article>' ) === 1, 'Shortcode limit respected' );
ff_require( wp_style_is( 'ff-portfolio-grid', 'enqueued' ), 'Plugin stylesheet enqueued' );
do_action( 'wp_enqueue_scripts' );
ff_require( wp_style_is( 'form-field-child', 'enqueued' ), 'Child theme stylesheet enqueued' );

$filtered = do_shortcode( '[form_field_collection category="field-accessories" columns="3"]' );
ff_require( strpos( $filtered, 'ff-columns-3' ) !== false && strpos( $filtered, 'Field Test Tote' ) !== false && strpos( $filtered, 'Field Test Tee' ) === false, 'Category and desktop column customization respected' );
ff_require( strpos( $filtered, 'Sold out' ) !== false, 'Out-of-stock state rendered' );
ff_require( strpos( do_shortcode( '[form_field_collection columns="99"]' ), 'ff-columns-4' ) !== false, 'Invalid column input falls back to four' );
ff_require( WP_Block_Styles_Registry::get_instance()->is_registered( 'core/button', 'form-field-outline' ), 'Custom editor button style registered' );
