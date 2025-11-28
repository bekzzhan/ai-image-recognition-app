import React, {useCallback} from 'react';
import {useDispatch, useSelector} from "react-redux";
import styles from "./PreviewBlock.module.scss";
import {clearFile, setLoading, setParams, setResult} from "../../store/imageSlice";
import {request} from "../../config/request";

const PreviewBlock = () => {
  const dispatch = useDispatch();
  const { preview, loading, params, file } = useSelector((state) => state.image);
  
  const handleParamChange = (key, value) => {
    dispatch(setParams({ [key]: value }));
  };
  
  const handleAnalyze = useCallback(async () => {
    dispatch(setLoading(true));
    try {
      const data = await request(file, params.tone, params.length, params.context, params.language);
      dispatch(setResult(data));
    } catch (error) {
      console.error('Error:', error);
    } finally {
      dispatch(setLoading(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);
  
  return (
    <div>
      <img src={preview} alt="Preview" className={styles.PreviewImage}/>
      
      <div className={styles.ParamsSection}>
        <h3>⚙️ Recognition Parameters</h3>
        <div className={styles.ParamsGrid}>
          <div className={styles.ParamGroup}>
            <label className={styles.ParamLabel}>Tone</label>
            <select
              className={styles.ParamSelect}
              disabled={loading}
              value={params.tone}
              onChange={(e) => handleParamChange('tone', e.target.value)}
            >
              <option value="Friendly">Friendly</option>
              <option value="Neutral">Neutral</option>
              <option value="Professional">Professional</option>
            </select>
          </div>
          
          <div className={styles.ParamGroup}>
            <label className={styles.ParamLabel}>Length</label>
            <select
              className={styles.ParamSelect}
              disabled={loading}
              value={params.length}
              onChange={(e) => handleParamChange('length', e.target.value)}
            >
              <option value="Short">Short</option>
              <option value="Medium">Medium</option>
              <option value="Long">Long</option>
            </select>
          </div>
          
          <div className={styles.ParamGroup}>
            <label className={styles.ParamLabel}>Language</label>
            <select
              className={styles.ParamSelect}
              disabled={loading}
              value={params.language}
              onChange={(e) => handleParamChange('language', e.target.value)}
            >
              <option value="English">English</option>
              <option value="Deutsch">Deutsch</option>
              <option value="French">French</option>
            </select>
          </div>
          
          <div className={styles.ParamGroup}>
            <label className={styles.ParamLabel}>Context (optional)</label>
            <textarea
              className={styles.ParamTextarea}
              disabled={loading}
              placeholder="Add additional context..."
              value={params.context}
              onChange={(e) => handleParamChange('context', e.target.value)}
            />
          </div>
        </div>
      </div>
      
      <div className={styles.PreviewButtonsWrap}>
        <button
          className="btn btn-success btn-lg"
          onClick={handleAnalyze}
          disabled={loading}
        >
          {loading ? 'Analyzing...' : 'Analyze Image'}
        </button>
        <button
          className="btn btn-outline btn-lg"
          onClick={() => dispatch(clearFile())}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default PreviewBlock;
