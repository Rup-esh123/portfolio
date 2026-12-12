-- ==============================================================================
-- INSERT PLANTGUARD & SMART PLANT MONITORING INTO SUPABASE
-- ==============================================================================

INSERT INTO public.projects (
  name, slug, tagline, description, full_description,
  problem, solution, impact, status, tags, features,
  tech_stack, metrics, challenges, learnings,
  github_url, icon, icon_bg, border_color,
  display_order, published
) VALUES
(
  'PlantGuard',
  'plantguard',
  'CNN-Based Smart Plant Disease Detection System',
  'A CNN-based plant disease detection system that identifies and classifies plant diseases from leaf images.',
  'PlantGuard is an AI-powered agricultural diagnostic platform utilizing Convolutional Neural Networks (CNNs) to detect and classify plant leaf diseases accurately in real time.',
  'Crop diseases cause severe yield losses globally, yet rural farmers often lack timely access to plant pathologists.',
  'An end-to-end computer vision inference pipeline combining OpenCV preprocessing with a trained TensorFlow CNN model.',
  'Enables early crop disease detection and sustainable agriculture.',
  'Live',
  ARRAY['Computer Vision', 'AgriTech AI', 'Python', 'TensorFlow', 'CNN', 'OpenCV'],
  ARRAY[
    'CNN Leaf Disease Classification: Deep learning image classifier trained on multi-species leaf datasets.',
    'OpenCV Image Preprocessing: Automated leaf segmentation and normalization.',
    'Actionable Treatment Guidance: Clear confidence scores and recommended remedies.'
  ],
  ARRAY['Python', 'TensorFlow', 'CNN', 'OpenCV', 'React', 'Tailwind CSS'],
  ARRAY['Multi-species Leaf Disease Detection', 'Real-Time Inference'],
  ARRAY['Varying field lighting — Solution: Data augmentation and OpenCV normalization.'],
  ARRAY['On-device TensorFlow Lite mobile scanning'],
  NULL,
  'Layers',
  'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  'rgba(34, 211, 184, 0.35)',
  6,
  true
),
(
  'Smart Plant Monitoring & Irrigation',
  'smart-plant-monitoring',
  'IoT Automated Soil Moisture & Plant Health System',
  'An IoT-based system that monitors soil moisture, temperature, and light, and automates plant irrigation.',
  'Smart Plant Monitoring & Irrigation is an automated embedded IoT solution built around the ESP32 microcontroller that tracks soil moisture, temperature, and light, triggering a relay-controlled pump automatically.',
  'Manual irrigation frequently leads to over-watering or under-watering, wasting freshwater and stressing plants.',
  'Closed-loop embedded IoT hardware connecting soil/DHT11 sensors, ESP32 control logic, relay actuation, and a 16x2 LCD.',
  'Conserves water and automates plant care reliably.',
  'Live',
  ARRAY['IoT', 'ESP32', 'DHT11', 'Relay', 'LCD'],
  ARRAY[
    'Real-Time Soil & Climate Sensing: Continuous soil moisture and DHT11 temperature/humidity readings.',
    'Automated Relay Pump Control: Triggers water pump automatically when moisture drops below threshold.',
    'Live I2C LCD Readout: Displays live telemetry directly on an onboard 16x2 LCD.'
  ],
  ARRAY['IoT', 'ESP32', 'DHT11', 'Relay', 'LCD'],
  ARRAY['Automated Threshold Watering', 'Live 16x2 LCD Telemetry'],
  ARRAY['Relay chattering near threshold — Solution: Firmware hysteresis bands.'],
  ARRAY['Wi-Fi MQTT cloud dashboard for remote alerts'],
  NULL,
  'Globe',
  'bg-green-500/20 text-green-400 border-green-500/30',
  'rgba(34, 197, 94, 0.35)',
  7,
  true
)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  tagline = EXCLUDED.tagline,
  description = EXCLUDED.description,
  tech_stack = EXCLUDED.tech_stack,
  display_order = EXCLUDED.display_order,
  updated_at = now();
