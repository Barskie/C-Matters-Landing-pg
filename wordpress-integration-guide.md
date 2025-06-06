# WordPress Integration Guide for CoochieMatters Design

## Option 1: Using WordPress Customizer (Easiest)

### Step 1: Add Custom CSS
1. Go to your WordPress admin dashboard
2. Navigate to **Appearance → Customize**
3. Click on **Additional CSS**
4. Copy and paste the entire contents of `wordpress-custom.css`
5. Click **Publish**

### Step 2: Add Custom HTML Widgets
1. Go to **Appearance → Widgets** or use Elementor
2. Add HTML widgets for any custom sections you want
3. Copy code from `elementor-widgets.html` for specific widgets

## Option 2: Using Elementor (Recommended)

### Step 1: Install Required Plugins
- Elementor (free version works)
- Elementor Pro (for advanced widgets - optional)

### Step 2: Add Global CSS
1. Go to **Elementor → Custom CSS** (if available)
2. OR use **Appearance → Customize → Additional CSS**
3. Paste the `wordpress-custom.css` content

### Step 3: Create Pages with Elementor
1. Create new page or edit existing
2. Edit with Elementor
3. Use the custom widgets from `elementor-widgets.html`
4. Add CSS classes like `cm-hero-section`, `cm-services-section` to your sections

### Step 4: Add Custom HTML Widgets
- Drag HTML widget into Elementor
- Paste widget code from `elementor-widgets.html`
- Each widget is self-contained with its own styling

## Option 3: Child Theme (Most Control)

### Step 1: Create Child Theme
1. Create folder: `/wp-content/themes/your-theme-child/`
2. Create `style.css`:
```css
/*
Theme Name: Your Theme Child
Template: your-parent-theme-name
*/

@import url("../your-parent-theme/style.css");
/* Then add all custom CSS here */
```

### Step 2: Create Functions File
Create `functions.php`:
```php
<?php
function coochie_matters_enqueue_styles() {
    wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&family=Poppins:wght@300;400;600;700&display=swap');
    wp_enqueue_style('font-awesome', 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css');
}
add_action('wp_enqueue_scripts', 'coochie_matters_enqueue_styles');

function coochie_matters_custom_scripts() {
    wp_enqueue_script('coochie-matters-js', get_stylesheet_directory_uri() . '/custom.js', array('jquery'), '1.0.0', true);
}
add_action('wp_enqueue_scripts', 'coochie_matters_custom_scripts');
?>
```

### Step 3: Add Custom JavaScript
Create `custom.js` with contents from `script.js`

## Option 4: Page Builder Integration

### For Divi Builder:
- Add CSS to **Divi → Theme Options → Custom CSS**
- Use Code Modules for HTML widgets

### For Beaver Builder:
- Add CSS to **Settings → CSS**
- Use HTML modules for custom widgets

### For Gutenberg:
- Add CSS to **Appearance → Customize → Additional CSS**
- Use Custom HTML blocks

## Quick Setup Checklist

✅ **Fonts**: Quicksand (headings) + Poppins (body text)
✅ **Colors**: Primary #e6007e, Secondary #ff1493
✅ **CSS Variables**: All defined in wordpress-custom.css
✅ **Responsive**: Mobile-first design included
✅ **Animations**: Floating elements and hover effects
✅ **Widgets**: Pre-built hero, services, testimonials, email capture

## Essential CSS Classes to Apply

- `.cm-hero-section` - For hero/banner sections
- `.cm-services-section` - For services grid
- `.cm-testimonials-section` - For testimonial areas
- `.cm-fade-in-up` - For scroll animations
- `.cm-glow-on-hover` - For special hover effects
- `.cm-gradient-text` - For gradient text effects

## Widget Implementation

Each widget in `elementor-widgets.html` can be:
1. Copied into Elementor HTML widgets
2. Added to WordPress HTML blocks
3. Integrated into custom page templates
4. Used in widget areas (sidebars, footers)

## Color Customization

To change colors, update these CSS variables:
```css
:root {
    --cm-primary: #e6007e;      /* Main pink */
    --cm-secondary: #ff1493;     /* Accent pink */
    --cm-light-pink: #fff8fb;    /* Background */
    --cm-gradient-pink: #ffebf5; /* Gradient */
}
```

## Performance Notes

- All styles are optimized for performance
- Uses CSS custom properties for easy customization
- Includes reduced motion support for accessibility
- Mobile-optimized with responsive breakpoints