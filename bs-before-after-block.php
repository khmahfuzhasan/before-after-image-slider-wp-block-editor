<?php
/**
 * Plugin Name: BS Before After Block
 * Description: A professional Gutenberg before/after image slider block.
 * Version: 1.0.3.2
 * Author: Mahfuz Hasan
 * Author URI: https://www.fiverr.com/star_stuff/
 * Plugin URI: https://www.fiverr.com/star_stuff/
 * Text Domain: bs-before-after-block
 */

if (!defined('ABSPATH')) {
    exit;
}

function bs_ba_block_register() {
    wp_register_script(
        'bs-ba-block-editor',
        plugins_url('assets/block.js', __FILE__),
        array('wp-blocks', 'wp-element', 'wp-editor', 'wp-block-editor', 'wp-components', 'wp-i18n'),
        '1.0.3.2',
        true
    );

    wp_register_style(
        'bs-ba-block-editor-style',
        plugins_url('assets/editor.css', __FILE__),
        array(),
        '1.0.3.2'
    );

    wp_register_style(
        'bs-ba-block-style',
        plugins_url('assets/style.css', __FILE__),
        array(),
        '1.0.3.2'
    );

    wp_register_script(
        'bs-ba-block-frontend',
        plugins_url('assets/frontend.js', __FILE__),
        array(),
        '1.0.3.2',
        true
    );

    register_block_type('bs/before-after-slider', array(
        'editor_script' => 'bs-ba-block-editor',
        'editor_style'  => 'bs-ba-block-editor-style',
        'style'         => 'bs-ba-block-style',
        'script'        => 'bs-ba-block-frontend',
    ));
}
add_action('init', 'bs_ba_block_register');
