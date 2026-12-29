<?php
defined('ABSPATH') || exit;

add_action('wp_enqueue_scripts', static function (): void {
    if (is_front_page()) {
        wp_enqueue_style('sablefern-walk', get_theme_file_uri('house-tour.css'), ['sablefern-house'], '1.0.0');
        wp_enqueue_script('sablefern-walk', get_theme_file_uri('house-tour.js'), [], '1.0.0', true);
    }
}, 20);
