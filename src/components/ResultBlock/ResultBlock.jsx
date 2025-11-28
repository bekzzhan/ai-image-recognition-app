/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from "react-redux";
import styles from "./ResultBlock.module.scss";
import {clearFile, toggleObjectSelection} from "../../store/imageSlice";

const ResultBlock = () => {
  const dispatch = useDispatch();
  const { preview, result, selectedObjects } = useSelector((state) => state.image);
  const [copySuccess, setCopySuccess] = useState('');
  
  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopySuccess(field);
    });
  };
  
  const drawCanvas = () => {
    if (!result || !preview) return;
    
    const img = new Image();
    img.src = preview;
    
    img.onload = () => {
      const canvas = document.getElementById("canvas");
      if (!canvas) return;
      
      const ctx = canvas.getContext("2d");
      const maxWidth = window.innerWidth < 768 ? window.innerWidth - 80 : 800;
      const scale = Math.min(1, maxWidth / img.width);
      
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      
      selectedObjects.forEach((index) => {
        const obj = result.objects[index];
        if (!obj) return;
        
        const x = obj.bbox.x1 * scale;
        const y = obj.bbox.y1 * scale;
        const w = (obj.bbox.x2 - obj.bbox.x1) * scale;
        const h = (obj.bbox.y2 - obj.bbox.y1) * scale;
        
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#10b981";
        ctx.strokeRect(x, y, w, h);
        
        const text = `${index + 1}. ${obj.label}`;
        const padding = 4;
        
        ctx.font = "10px system-ui, sans-serif";
        const metrics = ctx.measureText(text);
        
        ctx.fillStyle = "rgba(16, 185, 129, 0.9)";
        ctx.fillRect(x, y, metrics.width + padding * 2, 18);
        
        ctx.fillStyle = "#ffffff";
        ctx.fillText(text, x + padding, y + 12);
      });
    };
  };
  
  useEffect(() => {
    drawCanvas();
  }, [result, preview, selectedObjects]);
  
  return (
    <>
      <div className={styles.CanvasContainer}>
        <canvas id="canvas"/>
      </div>
      
      <div className={styles.ResultHeader}>
        <div className={styles.CopyField}>
          <div className={styles.CopyFieldHeader}>
            <label className={styles.CopyLabel}>Title</label>
            <button
              className={styles.CopyBtn}
              onClick={() => copyToClipboard(result.title, 'Title')}
            >
              {copySuccess === 'Title' ? '✓ Copied!' : '📋 Copy'}
            </button>
          </div>
          <h2>{result.title}</h2>
        </div>
        
        <div className={styles.CopyField}>
          <div className={styles.CopyFieldHeader}>
            <label className={styles.CopyLabel}>Description</label>
            <button
              className={styles.CopyBtn}
              onClick={() => copyToClipboard(result.description, 'Description')}
            >
              {copySuccess === 'Description' ? '✓ Copied!' : '📋 Copy'}
            </button>
          </div>
          <p>{result.description}</p>
        </div>
        
        <div className={styles.CopyField}>
          <div className={styles.CopyFieldHeader}>
            <label className={styles.CopyLabel}>Keywords</label>
            <button
              className={styles.CopyBtn}
              onClick={() => copyToClipboard(result.keywords.join(', '), 'Keywords')}
            >
              {copySuccess === 'Keywords' ? '✓ Copied!' : '📋 Copy'}
            </button>
          </div>
          <div className={styles.Keywords}>
            {result.keywords.map((keyword, i) => (
              <span key={i} className={styles.KeywordTag}>#{keyword}</span>
            ))}
          </div>
        </div>
      </div>
      
      <div className={styles.ObjectsSection}>
        <h3>🎯 Detected Objects ({result.objects.length})</h3>
        <p className={styles.ObjectsHint}>
          Click on objects to highlight them on the image
        </p>
        {result.objects.map((obj, i) => (
          <div
            key={i}
            className={`${styles.ObjectItem} ${selectedObjects.includes(i) ? styles.ObjectItemSelected : ''}`}
            onClick={() => dispatch(toggleObjectSelection(i))}
          >
            <span className={styles.ObjectNumber}>{i + 1}</span>
            <span className={styles.ObjectLabel}>{obj.label}</span>
          </div>
        ))}
      </div>
      
      <button
        className="btn btn-primary btn-lg w-100"
        onClick={() => dispatch(clearFile())}
      >
        🔄 Analyze New Image
      </button>
    </>
  );
};

export default ResultBlock;
