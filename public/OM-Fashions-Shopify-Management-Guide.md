# OM Fashions - Shopify Store Management Guide

---

## Table of Contents

1. [Getting Started](#getting-started)
2. [Managing Products](#managing-products)
3. [Managing Collections](#managing-collections)
4. [Hero Slider Products](#hero-slider-products)
5. [Featured Products](#featured-products)
6. [Category Pages](#category-pages)
7. [Mega Menu Setup](#mega-menu-setup)
8. [Wedding & Festive Sections](#wedding--festive-sections)
9. [Images Best Practices](#images-best-practices)
10. [Quick Reference](#quick-reference)

---

## Getting Started

### Accessing Shopify Admin

1. Go to: **https://admin.shopify.com**
2. Log in with your credentials
3. You'll see the main dashboard

### Key Areas You'll Use

| Section | Purpose |
|---------|---------|
| **Products** | Add, edit, delete products |
| **Collections** | Group products into categories |
| **Settings** | Store settings, payments, shipping |

---

## Managing Products

### Product Types Reference (IMPORTANT!)

When adding products, use one of these **exact product types** in the "Product type" field to ensure they appear in the correct website category:

#### Topwear Product Types
| Product Type | Description |
|-------------|-------------|
| `Kurta` | Standalone kurtas |
| `Kurta Set` | Kurta with palazzo/pants sets |
| `Kurti Set` | Kurti with palazzo sets |
| `Anarkali Suit` | Floor-length anarkali suits |
| `Top` | Western/Indo-western tops |
| `Jacket` | Jackets, capes, shrugs |

#### Bottomwear Product Types
| Product Type | Description |
|-------------|-------------|
| `Palazzo` | Palazzo pants |
| `Trouser` | Trousers and pants |
| `Salwar` | Traditional salwars |
| `Churidar` | Churidar pants |
| `Skirt` | Ethnic skirts |
| `Sharara Set` | Sharara sets |

#### Wedding Product Types
| Product Type | Description |
|-------------|-------------|
| `Wedding Wear` | General wedding attire |
| `Lehenga` | Bridal and wedding lehengas |
| `Gown` | Reception and sangeet gowns |

#### Drapewear Product Types
| Product Type | Description |
|-------------|-------------|
| `Saree` | Traditional and contemporary sarees |
| `Dupatta` | Standalone dupattas |
| `Shawl` | Shawls |
| `Stole` | Stoles |

#### Footwear Product Types
| Product Type | Description |
|-------------|-------------|
| `Footwear` | General footwear |
| `Heels` | Heel sandals |
| `Flats` | Flat sandals |
| `Wedges` | Wedge sandals |
| `Juttis` | Traditional juttis |

#### Festive Product Types
| Product Type | Description |
|-------------|-------------|
| `Festive Wear` | General festive attire |

**Note:** Product types are case-sensitive. Use exact spelling shown above.

---

### Adding a New Product

1. Go to **Products** → **Add product**
2. Fill in the details:

| Field | Description | Example |
|-------|-------------|---------|
| **Title** | Product name | "Pink Silk Anarkali Suit" |
| **Description** | Detailed product info | Fabric, care instructions, etc. |
| **Product type** | **Use types from list above!** | "Anarkali Suit" |
| **Media** | Product images | Upload high-quality photos |
| **Price** | Selling price | ₹4,999 |
| **Compare at price** | Original price (for sales) | ₹6,999 |
| **Inventory** | Stock quantity | 25 |
| **Variants** | Size/Color options | S, M, L, XL |

### Adding Product Variants (Sizes/Colors)

1. Scroll to **Variants** section
2. Click **Add options like size or color**
3. Add option name: **Size**
4. Add values: **S, M, L, XL, XXL**
5. Set individual prices/inventory per variant if needed

### Adding Product Images

1. Click **Add media** in the product editor
2. Upload multiple images (recommended: 3-5 per product)
3. **First image** = Main display image
4. Drag to reorder images
5. Add **Alt text** for each image (helps with SEO)

**Image Requirements:**
- Format: JPG or PNG
- Size: At least 1024 x 1024 pixels
- Background: Clean, preferably white or light
- Quality: High resolution, well-lit

---

## Managing Collections

Collections are used to group products and appear in your navigation menu.

### Creating a Collection

1. Go to **Products** → **Collections**
2. Click **Create collection**
3. Fill in:

| Field | Description |
|-------|-------------|
| **Title** | Collection name (e.g., "Topwear", "Wedding") |
| **Description** | Brief description of the collection |
| **Collection image** | Banner/featured image for the collection |

### Collection Types

| Type | How It Works |
|------|--------------|
| **Manual** | You manually add products |
| **Automated** | Products added based on conditions (tags, price, etc.) |

### Recommended Collections to Create

| Collection Handle | Purpose | Products to Include |
|-------------------|---------|---------------------|
| `topwear` | Topwear category page | Kurtis, Tops, Tunics |
| `bottomwear` | Bottomwear category page | Palazzos, Pants, Skirts |
| `drapewear` | Drapewear category page | Sarees, Dupattas |
| `footwear` | Footwear category page | Juttis, Heels, Flats |
| `wedding` | Wedding collection | Bridal wear, Heavy suits |
| `festive` | Festive collection | Party wear, Festival outfits |
| `sale` | Sale items | Discounted products |
| `elleven` | Elleven brand | Elleven collection items |

---

## Hero Slider Products

The hero slider on the homepage displays featured products with the `hero` tag.

### Adding Products to Hero Slider

1. Go to **Products** → Select a product
2. Scroll to **Tags** section (right sidebar)
3. Add tag: **hero**
4. Save the product

### Hero Slider Requirements

- Tag products with **hero** (lowercase)
- Products will automatically appear in the homepage slider
- Recommended: 3-5 hero products maximum
- Use products with **high-quality images**

---

## Featured Products

Featured products appear in special sections throughout the site.

### Marking Products as Featured

1. Go to **Products** → Select a product
2. In **Tags** section, add: **featured**
3. Save the product

### Where Featured Products Appear

- Homepage featured section
- Mega menu featured products dropdown
- Collection page highlights

---

## Category Pages

Category pages (Topwear, Bottomwear, etc.) pull products from Shopify collections.

### How Category Pages Work

| Website Page | Shopify Collection Handle |
|--------------|---------------------------|
| /topwear | `topwear` |
| /bottomwear | `bottomwear` |
| /drapewear | `drapewear` |
| /footwear | `footwear` |
| /wedding | `wedding` |
| /festive | `festive` |
| /sale | `sale` |
| /elleven | `elleven` |

### Setting Up a Category

1. Create a collection with the matching handle
2. Add products to that collection
3. Products will automatically appear on the website

**To find/set collection handle:**
1. Create/edit the collection
2. Scroll to **Search engine listing**
3. The handle is the URL slug (e.g., `/collections/topwear`)

---

## Mega Menu Setup

The mega navigation menu displays collections and featured products.

### Collections in Mega Menu

Collections appear in the "Collections" dropdown automatically if:
1. Collection exists in Shopify
2. Collection has an **image** set
3. Collection is **published** (visible)

### Setting Collection Images

1. Go to **Products** → **Collections**
2. Select a collection
3. Click **Add image** in the Collection image section
4. Upload a banner image (recommended: 800 x 600 pixels)

---

## Wedding & Festive Sections

### Wedding Categories

Create collections or tag products with these tags to populate the wedding menu:

| Tag/Collection | Purpose |
|----------------|---------|
| `wedding-lehengas` | Bridal Lehengas |
| `wedding-sarees` | Wedding Sarees |
| `wedding-suits` | Heavy Suits |
| `wedding-gowns` | Wedding Gowns |

### Festive Categories

| Tag/Collection | Purpose |
|----------------|---------|
| `festive-kurtas` | Festival Kurtas |
| `festive-suits` | Party Suits |
| `festive-sarees` | Festive Sarees |
| `festive-sets` | Coordinated Sets |

---

## Images Best Practices

### Product Images

| Aspect | Recommendation |
|--------|----------------|
| **Size** | Minimum 1024 x 1024 px |
| **Format** | JPG for photos, PNG for graphics |
| **Background** | White or light, clean |
| **Quantity** | 3-5 images per product |
| **Angles** | Front, back, detail, worn |

### Collection Images

| Aspect | Recommendation |
|--------|----------------|
| **Size** | 800 x 600 px or larger |
| **Style** | Lifestyle or product collage |
| **Text** | Avoid text in images |

### Hero/Banner Images

| Aspect | Recommendation |
|--------|----------------|
| **Size** | 1920 x 1080 px |
| **Quality** | High resolution, professional |
| **Focus** | Product should be clearly visible |

---

## Quick Reference

### Tags Cheat Sheet

| Tag | Effect on Website |
|-----|-------------------|
| `hero` | Appears in homepage hero slider |
| `featured` | Appears in featured sections |
| `sale` | Appears in sale collection |
| `new` | Can be used for new arrivals |
| `bestseller` | Can be used for popular items |

### Collection Handles

| Handle | Website Page |
|--------|--------------|
| `topwear` | /topwear |
| `bottomwear` | /bottomwear |
| `drapewear` | /drapewear |
| `footwear` | /footwear |
| `wedding` | /wedding |
| `festive` | /festive |
| `sale` | /sale |
| `elleven` | /elleven |
| `collections` | /collections |

### Common Tasks

| Task | Steps |
|------|-------|
| **Add product to homepage slider** | Add `hero` tag to product |
| **Feature a product** | Add `featured` tag to product |
| **Add to sale** | Add product to `sale` collection |
| **Change price** | Edit product → Update price |
| **Add size variant** | Edit product → Variants → Add size |
| **Update product image** | Edit product → Media → Replace image |

---

## Need Help?

For technical support or website changes, contact:
- **Email:** [Your Support Email]
- **Phone:** [Your Support Phone]

---

*Last Updated: December 2024*
*OM Fashions - Shopify Management Guide v1.0*
