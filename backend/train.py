"""
YOLOv5 Training Script for Weed Detection
Train a custom YOLOv5 model on agricultural field images
"""

import os
import sys
import argparse
import yaml
import json
import shutil
from pathlib import Path
from datetime import datetime

def setup_dataset(data_dir, train_ratio=0.8):
    """
    Organize dataset into YOLOv5 format
    
    Expected input structure:
    data_dir/
        images/
            img1.jpg
            img2.jpg
            ...
        labels/
            img1.txt  (YOLO format: class x_center y_center width height)
            img2.txt
            ...
    
    Output structure:
    data_dir/
        train/
            images/
            labels/
        val/
            images/
            labels/
    """
    images_dir = Path(data_dir) / 'images'
    labels_dir = Path(data_dir) / 'labels'
    
    if not images_dir.exists():
        print(f"Creating sample dataset structure in {data_dir}")
        os.makedirs(images_dir, exist_ok=True)
        os.makedirs(labels_dir, exist_ok=True)
        print(f"Please add your training images to: {images_dir}")
        print(f"Please add your labels (YOLO format) to: {labels_dir}")
        return False
    
    # Get all image files
    image_extensions = ['.jpg', '.jpeg', '.png', '.bmp']
    images = [f for f in images_dir.iterdir() 
              if f.suffix.lower() in image_extensions]
    
    if len(images) == 0:
        print("No images found in dataset directory")
        return False
    
    print(f"Found {len(images)} images")
    
    # Split into train/val
    import random
    random.shuffle(images)
    split_idx = int(len(images) * train_ratio)
    train_images = images[:split_idx]
    val_images = images[split_idx:]
    
    # Create directories
    train_img_dir = Path(data_dir) / 'train' / 'images'
    train_lbl_dir = Path(data_dir) / 'train' / 'labels'
    val_img_dir = Path(data_dir) / 'val' / 'images'
    val_lbl_dir = Path(data_dir) / 'val' / 'labels'
    
    for d in [train_img_dir, train_lbl_dir, val_img_dir, val_lbl_dir]:
        os.makedirs(d, exist_ok=True)
    
    # Copy files
    def copy_files(image_list, img_dest, lbl_dest):
        for img_path in image_list:
            # Copy image
            shutil.copy(img_path, img_dest / img_path.name)
            
            # Copy label if exists
            label_path = labels_dir / (img_path.stem + '.txt')
            if label_path.exists():
                shutil.copy(label_path, lbl_dest / label_path.name)
    
    copy_files(train_images, train_img_dir, train_lbl_dir)
    copy_files(val_images, val_img_dir, val_lbl_dir)
    
    print(f"Training set: {len(train_images)} images")
    print(f"Validation set: {len(val_images)} images")
    
    return True

def create_data_yaml(data_dir, output_path):
    """Create YOLOv5 data configuration file"""
    
    # Weed class names
    class_names = [
        'Crabgrass', 'Dandelion', 'Clover', 'Bindweed',
        'Thistle', 'Pigweed', 'Lambsquarters', 'Foxtail'
    ]
    
    data_config = {
        'path': str(Path(data_dir).absolute()),
        'train': 'train/images',
        'val': 'val/images',
        'nc': len(class_names),
        'names': class_names
    }
    
    with open(output_path, 'w') as f:
        yaml.dump(data_config, f, default_flow_style=False)
    
    print(f"Data config saved to: {output_path}")
    return output_path

def train_model(data_yaml, epochs=100, batch_size=16, img_size=640, 
                model_size='s', device='', project='runs/train'):
    """
    Train YOLOv5 model
    
    Args:
        data_yaml: Path to data configuration file
        epochs: Number of training epochs
        batch_size: Batch size
        img_size: Image size for training
        model_size: YOLOv5 model size (n, s, m, l, x)
        device: Training device ('' for auto, 'cpu', '0', '0,1', etc.)
        project: Output directory for training results
    """
    try:
        import torch
        from ultralytics import YOLO
        
        # Select model
        model_name = f'yolov5{model_size}.pt'
        print(f"Loading base model: {model_name}")
        
        # Load pretrained model
        model = YOLO(model_name)
        
        # Training configuration
        results = model.train(
            data=data_yaml,
            epochs=epochs,
            batch=batch_size,
            imgsz=img_size,
            device=device,
            project=project,
            name='weed_detection',
            exist_ok=True,
            pretrained=True,
            optimizer='auto',
            verbose=True,
            seed=42,
            deterministic=True,
            patience=50,  # Early stopping patience
            save=True,
            save_period=10,
            cache=True,
            workers=8,
            cos_lr=True,
            close_mosaic=10,
            amp=True,  # Automatic mixed precision
        )
        
        print("\nTraining completed!")
        print(f"Best model saved to: {project}/weed_detection/weights/best.pt")
        
        return results
        
    except Exception as e:
        print(f"Training error: {e}")
        raise

def update_training_status(status_file, status_data):
    """Update training status for API monitoring"""
    with open(status_file, 'w') as f:
        json.dump(status_data, f, indent=2)

def main():
    parser = argparse.ArgumentParser(description='Train YOLOv5 for Weed Detection')
    parser.add_argument('--data', type=str, default='data/weed_dataset',
                        help='Path to dataset directory')
    parser.add_argument('--epochs', type=int, default=100,
                        help='Number of training epochs')
    parser.add_argument('--batch-size', type=int, default=16,
                        help='Batch size')
    parser.add_argument('--img-size', type=int, default=640,
                        help='Image size')
    parser.add_argument('--model', type=str, default='s',
                        choices=['n', 's', 'm', 'l', 'x'],
                        help='YOLOv5 model size')
    parser.add_argument('--device', type=str, default='',
                        help='Training device')
    parser.add_argument('--project', type=str, default='runs/train',
                        help='Output directory')
    
    args = parser.parse_args()
    
    print("=" * 60)
    print("MicroZard - YOLOv5 Weed Detection Training")
    print("=" * 60)
    print(f"Dataset: {args.data}")
    print(f"Epochs: {args.epochs}")
    print(f"Batch Size: {args.batch_size}")
    print(f"Image Size: {args.img_size}")
    print(f"Model: YOLOv5{args.model}")
    print("=" * 60)
    
    # Status file for API monitoring
    status_file = 'models/training_status.json'
    os.makedirs('models', exist_ok=True)
    
    # Setup dataset
    print("\n[1/3] Setting up dataset...")
    update_training_status(status_file, {
        'status': 'preparing',
        'stage': 'dataset_setup',
        'progress': 0,
        'started_at': datetime.now().isoformat()
    })
    
    if not setup_dataset(args.data):
        print("\nDataset setup incomplete. Please add training data and try again.")
        return
    
    # Create data configuration
    print("\n[2/3] Creating data configuration...")
    data_yaml = create_data_yaml(args.data, f'{args.data}/weed_data.yaml')
    
    # Train model
    print("\n[3/3] Starting training...")
    update_training_status(status_file, {
        'status': 'training',
        'stage': 'model_training',
        'epochs': args.epochs,
        'current_epoch': 0,
        'progress': 0,
        'started_at': datetime.now().isoformat()
    })
    
    try:
        results = train_model(
            data_yaml=data_yaml,
            epochs=args.epochs,
            batch_size=args.batch_size,
            img_size=args.img_size,
            model_size=args.model,
            device=args.device,
            project=args.project
        )
        
        update_training_status(status_file, {
            'status': 'completed',
            'stage': 'finished',
            'progress': 100,
            'best_model': f'{args.project}/weed_detection/weights/best.pt',
            'completed_at': datetime.now().isoformat()
        })
        
        print("\n" + "=" * 60)
        print("Training Complete!")
        print(f"Best model: {args.project}/weed_detection/weights/best.pt")
        print("=" * 60)
        
    except Exception as e:
        update_training_status(status_file, {
            'status': 'failed',
            'error': str(e),
            'failed_at': datetime.now().isoformat()
        })
        raise

if __name__ == '__main__':
    main()
