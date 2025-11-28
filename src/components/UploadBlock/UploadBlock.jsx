import React, {useState} from 'react';
import {setFile} from "../../store/imageSlice";
import {useDispatch} from "react-redux";
import styles from "./UploadBlock.module.scss";

const UploadBlock = () => {
  const dispatch = useDispatch();
  const [isDragging, setIsDragging] = useState(false);
  
  const MAX_FILE_SIZE = 10 * 1024 * 1024;
  
  const handleFileChange = (selectedFile) => {
    if (selectedFile) {
      if (selectedFile.size > MAX_FILE_SIZE) {
        alert(`File is too large. Maximum allowed size is 10 MB.`);
        return;
      }
      const previewUrl = URL.createObjectURL(selectedFile);
      dispatch(setFile({ file: selectedFile, preview: previewUrl }));
    }
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileChange(droppedFile);
    }
  };
  
  return (
    <div
      className={`${styles.UploadArea} ${isDragging ? 'dragging' : ''}`}
      onDrop={handleDrop}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
    >
      <input
        type="file"
        accept="image/jpeg, image/png, image/jpg, image/webp"
        onChange={(e) => handleFileChange(e.target.files[0])}
        style={{display: 'none'}}
        id="file-input"
      />
      
      <div className={styles.UploadIcon}>📷</div>
      <div className={styles.UploadTitle}>Drop your image here</div>
      <div className={styles.UploadSubtitle}>or click to browse</div>
      <div className={styles.UploadSubtitle}>JPG • PNG • WEBP • JPEG (up to 10MB per file)</div>
      
      <label htmlFor="file-input">
        <div className={styles.UploadBtn}>Choose File</div>
      </label>
    </div>
  );
};

export default UploadBlock;
