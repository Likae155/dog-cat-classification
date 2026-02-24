import os
import numpy as np
from flask import Flask, request, jsonify, render_template
from werkzeug.utils import secure_filename
from PIL import Image
import tensorflow as tf

app = Flask(__name__)
# Configure upload folder
UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# Ensure we have the model path right
MODEL_PATH = 'best_model_xception.keras'
model = None

try:
    print("Loading model...")
    model = tf.keras.models.load_model(MODEL_PATH)
    print("Model loaded successfully!")
except Exception as e:
    print(f"Error loading model: {e}")

def preprocess_image(image_path):
    # The model expects 150x150 input
    img = Image.open(image_path).convert('RGB')
    img = img.resize((150, 150))
    img_array = np.array(img)
    # Expand dimensions to match batch size (1, 150, 150, 3)
    img_array = np.expand_dims(img_array, axis=0)
    # Preprocess input using Xception's built-in preprocess function
    img_array = tf.keras.applications.xception.preprocess_input(img_array)
    return img_array

@app.route('/', methods=['GET'])
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    if model is None:
         return jsonify({'error': '모델을 불러오지 못했습니다. 서버 상태를 확인해주세요.'}), 500
         
    if 'file' not in request.files:
        return jsonify({'error': '파일이 제공되지 않았습니다.'}), 400
        
    file = request.files['file']
    
    if file.filename == '':
        return jsonify({'error': '선택된 파일이 없습니다.'}), 400
        
    if file:
        try:
            # Process the image directly from memory
            img = Image.open(file.stream).convert('RGB')
            img = img.resize((150, 150))
            img_array = np.array(img)
            img_array = np.expand_dims(img_array, axis=0)
            processed_image = tf.keras.applications.xception.preprocess_input(img_array)
            
            # Run prediction
            predictions = model.predict(processed_image)
            
            # Determine class
            probability = float(predictions[0][0]) if predictions.shape[1] == 1 else float(predictions[0][1])
            is_dog = probability > 0.5
            
            result_class = '강아지 🐶' if is_dog else '고양이 🐱'
            confidence = probability if is_dog else (1.0 - probability)
            
            return jsonify({
                'class': result_class,
                'confidence': f'{confidence * 100:.2f}%',
                'probability_dog': probability
            })
            
        except Exception as e:
            return jsonify({'error': f'예측 중 오류 발생: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
