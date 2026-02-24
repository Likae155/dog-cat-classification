# Cat & Dog Classification Web Service 🐶🐱

사전 학습된 Xception 모델을 기반으로 고양이와 강아지 이미지를 분류하는 로컬 웹 브라우저 서비스입니다.

## 🚀 로컬 환경 실행 방법 (Getting Started)

### 1️⃣ 필수 조건 (Prerequisites)
- [Miniconda](https://docs.conda.io/en/latest/miniconda.html) 또는 [Anaconda](https://www.anaconda.com/) 가 설치되어 있어야 합니다.

### 2️⃣ 가상환경 구축 및 패키지 설치
터미널(또는 Anaconda Prompt)을 열고, 프로젝트 디렉토리로 이동한 뒤 아래 명령어들을 순차적으로 실행합니다.

```bash
# 1. Python 3.10 환경의 conda 가상환경 'dog_cat_env' 생성
conda create -y -n dog_cat_env python=3.10

# 2. 'dog_cat_env' 가상환경 활성화 (필수)
conda activate dog_cat_env

# 3. 필요한 Python 패키지 설치 (Flask, TensorFlow, Pillow 등)
pip install -r requirements.txt
```

### 3️⃣ 웹 서버 실행
패키지 설치가 정상적으로 완료되면, 같은 가상환경(`dog_cat_env`)이 활성화된 상태에서 메인 애플리케이션 파일(`app.py`)을 실행합니다.

```bash
python app.py
```

### 4️⃣ 브라우저에서 서비스 접속
서버 구동이 완료되면 아래 주소 중 하나를 복사하여 사용하시는 웹 브라우저의 주소창에 입력하세요.

- **접속 주소:** `http://127.0.0.1:5000` (또는 `http://localhost:5000`)

### 5️⃣ 서비스 중단
서버를 종료하시려면 실행 중인 터미널 창에서 **`Ctrl + C`** 를 누르시면 됩니다. (Mac 환경에서는 `Control + C` 를 누르세요.)

---
✨ 화면에 접속하신 후, `강아지나 고양이의 이미지 파일(.jpg, .png)`을 마우스로 드래그 앤 드롭 하시면 자동으로 분류 결과를 확률% 와 함께 확인하실 수 있습니다.
