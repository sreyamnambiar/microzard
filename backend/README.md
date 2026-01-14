# MicroZard - YOLOv5 Weed Detection Backend

This is the Python backend for weed detection using YOLOv5 with Grad-CAM and Saliency map visualizations.

## Setup

```bash
cd backend
pip install -r requirements.txt
```

## Training

```bash
python train.py --data data/weed_dataset.yaml --epochs 100
```

## Running the API

```bash
python app.py
```

The API will be available at http://localhost:5000
