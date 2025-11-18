from flask import Flask, render_template, send_from_directory, jsonify
from flask_cors import CORS
import os

app = Flask(__name__, 
            static_folder='../assets',
            template_folder='templates')

# Enable CORS for React frontend
CORS(app)

# Image data with descriptions for different pages
IMAGES_DATA = {
    'homepage': [
        {
            'filename': 'HOME PAGE.jfif',
            'title': 'Syntec Fuel - Hydrogen Economy',
            'description': 'Empowering the future with silicon-based hydrogen technology',
            'category': 'hero'
        },
        {
            'filename': 'Synfuel_ synthetic fuel for cars and how it works.jfif',
            'title': 'Transportation Solutions',
            'description': 'Clean hydrogen fuel for vehicles, ships, and aviation',
            'category': 'transportation'
        },
        {
            'filename': 'DOE allocates $750 mn to advance clean hydrogen technology.jfif',
            'title': 'Industrial Power',
            'description': 'Reliable energy for manufacturing and heavy industry',
            'category': 'industrial'
        },
        {
            'filename': 'A Big Step Forward_ New Breakthrough Could Lead to Cleaner Hydrogen Energy.jfif',
            'title': 'Energy Storage',
            'description': 'Safe and efficient hydrogen storage solutions',
            'category': 'storage'
        }
    ],
    'technology': [
        {
            'filename': 'A Big Step Forward_ New Breakthrough Could Lead to Cleaner Hydrogen Energy.jfif',
            'title': 'Breakthrough in Hydrogen Energy',
            'description': 'Revolutionary advances in clean hydrogen technology',
            'category': 'research'
        },
        {
            'filename': 'DOE allocates $750 mn to advance clean hydrogen technology.jfif',
            'title': 'DOE Investment in Hydrogen',
            'description': '$750 million allocated to advance clean hydrogen technology',
            'category': 'investment'
        },
        {
            'filename': 'istockphoto-2209739180-1024x1024.jpg',
            'title': 'Silicon-Based Technology',
            'description': 'Our proprietary silicon-hydrogen integration process',
            'category': 'process'
        }
    ],
    'solutions': [
        {
            'filename': 'Synfuel_ synthetic fuel for cars and how it works.jfif',
            'title': 'Synthetic Fuel Solutions',
            'description': 'SYNTEC-FUEL for automotive applications',
            'category': 'automotive'
        },
        {
            'filename': 'istockphoto-1391049355-1024x1024.jpg',
            'title': 'Industrial Applications',
            'description': 'Large-scale hydrogen solutions for industry',
            'category': 'industrial'
        },
        {
            'filename': 'p2.jpg',
            'title': 'Research & Development',
            'description': 'Advanced R&D facilities for hydrogen innovation',
            'category': 'research'
        }
    ],
    'knowledge_base': [
        {
            'filename': 'Hydrogen manifesto introduced at The smarter E Europe Restart 2021.jfif',
            'title': 'Hydrogen Manifesto 2021',
            'description': 'Key insights from The smarter E Europe conference',
            'category': 'news'
        },
        {
            'filename': 'A Big Step Forward_ New Breakthrough Could Lead to Cleaner Hydrogen Energy.jfif',
            'title': 'Clean Hydrogen Breakthrough',
            'description': 'Latest developments in hydrogen energy technology',
            'category': 'article'
        },
        {
            'filename': 'DOE allocates $750 mn to advance clean hydrogen technology.jfif',
            'title': 'Government Investment',
            'description': 'Major funding for hydrogen technology advancement',
            'category': 'news'
        }
    ],
    'about': [
        {
            'filename': 'p2.jpg',
            'title': 'Our Facilities',
            'description': 'State-of-the-art research and development center',
            'category': 'facility'
        },
        {
            'filename': '72aa7e60-a745-49e6-bc20-6c7cb5de30e4.jfif',
            'title': 'Our Team',
            'description': 'Dedicated professionals driving hydrogen innovation',
            'category': 'team'
        }
    ]
}

# Routes
@app.route('/')
def index():
    return jsonify({
        'message': 'Syntec Fuel API',
        'version': '1.0',
        'endpoints': {
            '/api/images/<page>': 'Get images for specific page',
            '/api/images/all': 'Get all images',
            '/assets/<path>': 'Serve static assets'
        }
    })

@app.route('/api/images/<page>')
def get_images(page):
    """Get images for a specific page"""
    if page in IMAGES_DATA:
        return jsonify({
            'page': page,
            'images': IMAGES_DATA[page],
            'count': len(IMAGES_DATA[page])
        })
    return jsonify({'error': 'Page not found'}), 404

@app.route('/api/images/all')
def get_all_images():
    """Get all images organized by page"""
    return jsonify({
        'data': IMAGES_DATA,
        'total_pages': len(IMAGES_DATA),
        'total_images': sum(len(images) for images in IMAGES_DATA.values())
    })

@app.route('/assets/<path:filename>')
def serve_asset(filename):
    """Serve static assets (images, css, js)"""
    return send_from_directory('../assets', filename)

@app.route('/assets/images/<path:filename>')
def serve_image(filename):
    """Serve images from assets/images directory"""
    return send_from_directory('../assets/images', filename)

# API endpoint for image gallery
@app.route('/api/gallery')
def gallery():
    """Get all images in a gallery format"""
    all_images = []
    for page, images in IMAGES_DATA.items():
        for img in images:
            all_images.append({
                **img,
                'page': page,
                'url': f'/assets/images/{img["filename"]}'
            })
    return jsonify({
        'gallery': all_images,
        'total': len(all_images)
    })

# API endpoint for featured images
@app.route('/api/featured')
def featured():
    """Get featured images for homepage"""
    featured_images = [
        {
            'filename': 'istockphoto-1391049355-1024x1024.jpg',
            'title': 'Revolutionary Hydrogen Technology',
            'description': 'Leading the way in silicon-based hydrogen solutions',
            'url': '/assets/images/istockphoto-1391049355-1024x1024.jpg'
        },
        {
            'filename': 'A Big Step Forward_ New Breakthrough Could Lead to Cleaner Hydrogen Energy.jfif',
            'title': 'Clean Energy Innovation',
            'description': 'Breakthrough technology for a sustainable future',
            'url': '/assets/images/A Big Step Forward_ New Breakthrough Could Lead to Cleaner Hydrogen Energy.jfif'
        },
        {
            'filename': 'Synfuel_ synthetic fuel for cars and how it works.jfif',
            'title': 'SYNTEC-FUEL Solutions',
            'description': 'Synthetic fuel technology for automotive applications',
            'url': '/assets/images/Synfuel_ synthetic fuel for cars and how it works.jfif'
        }
    ]
    return jsonify({'featured': featured_images})

# Health check endpoint
@app.route('/health')
def health():
    return jsonify({'status': 'healthy', 'service': 'Syntec Fuel API'})

if __name__ == '__main__':
    print("=" * 60)
    print("🚀 Syntec Fuel Flask Backend Starting...")
    print("=" * 60)
    print(f"📁 Static folder: {app.static_folder}")
    print(f"📁 Template folder: {app.template_folder}")
    print("🌐 Server running on: http://localhost:5000")
    print("🔗 API Endpoints:")
    print("   - http://localhost:5000/api/images/homepage")
    print("   - http://localhost:5000/api/images/technology")
    print("   - http://localhost:5000/api/images/solutions")
    print("   - http://localhost:5000/api/images/all")
    print("   - http://localhost:5000/api/gallery")
    print("   - http://localhost:5000/api/featured")
    print("=" * 60)
    app.run(debug=True, host='0.0.0.0', port=5000)

