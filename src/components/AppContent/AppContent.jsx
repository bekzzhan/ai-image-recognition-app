import {useSelector} from "react-redux";
import styles from "./AppContent.module.scss";
import ResultBlock from "../ResultBlock/ResultBlock";
import UploadBlock from "../UploadBlock/UploadBlock";
import PreviewBlock from "../PreviewBlock/PreviewBlock";

const AppContent = () => {
  const { preview, result } = useSelector((state) => state.image);
  
  return (
    <div className={styles.AppWrapper}>
      <div className={styles.Container}>
        <div className={styles.Header}>
          <h1>AI Image Recognition</h1>
          <p>Upload an image to detect and identify objects</p>
        </div>
        <div className={styles.MainCard}>
          {!preview ? <UploadBlock /> : !result ? <PreviewBlock /> : <ResultBlock />}
        </div>
      </div>
    </div>
  );
}

export default AppContent;
