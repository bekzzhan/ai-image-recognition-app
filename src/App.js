import './App.css';
import {useCallback, useEffect, useState} from "react";
import {Spinner, Form, Container} from "react-bootstrap";
import {request} from "./config/request";

function App() {
  const [loading, setLoading] = useState(false);
  const [tone, setTone] = useState('neutral');
  const [length, setLength] = useState('medium');
  const [context, setContext] = useState('');
  const [file, setFile] = useState('');
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState();
  
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
    }
  };
  
  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const data = await request(file, tone, length, context);
      setResult(data);
    } catch (error) {
      console.error('Error:', error);
      alert('Recognition error');
    } finally {
      setLoading(false);
    }
  };
  
  const drawBoundingBoxes = useCallback(() => {
    const img = new Image();
    img.src = preview;
    
    img.onload = () => {
      const canvas = document.getElementById("canvas");
      const ctx = canvas.getContext("2d");
      
      const maxWidth = 800;
      const scale = Math.min(1, maxWidth / img.width);
      
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#00ff00";
      ctx.font = "20px Arial";
      
      result.objects.forEach((obj, index) => {
        const x = obj.bbox.x1 * scale;
        const y = obj.bbox.y1 * scale;
        const w = (obj.bbox.x2 - obj.bbox.x1) * scale;
        const h = (obj.bbox.y2 - obj.bbox.y1) * scale;
        
        ctx.strokeRect(x, y, w, h);
        
        const text = `${index + 1}. ${obj.label}`;
        ctx.fillStyle = "rgba(0, 255, 0, 0.8)";
        ctx.fillRect(x, y - 25, ctx.measureText(text).width + 10, 25);
        ctx.fillStyle = "#000";
        ctx.fillText(text, x + 5, y - 5);
      });
    };
  }, [result, preview]);
  
  useEffect(() => {
    if (result && preview) {
      drawBoundingBoxes();
    }
  }, [result])
  
  return (
    <div className="App">
      <Container>
        <div className="h-100 d-flex justify-content-center align-items-center">
          <div className="d-flex flex-column gap-3">
            <div>
              {!!preview &&
                <img src={preview} alt="selectedFile" style={{maxWidth: '100%', height: '400px', display: 'block'}}/>}
            </div>
            <input type="file" onChange={handleFileChange}/>
            <div>
              <Form.Label htmlFor="toneSelect" column={true}>Tone</Form.Label>
              <Form.Select id="toneSelect" aria-label="Tone" value={tone} onChange={(e) => setTone(e.target.value)}>
                {['friendly', 'neutral', 'professional'].map((item, index) => (<option value={item}>{item}</option>))}
              </Form.Select>
            </div>
            <div>
              <Form.Label htmlFor="lengthSelect" column={true}>Length</Form.Label>
              <Form.Select id="lengthSelect" aria-label="Length" value={length}
                           onChange={(e) => setLength(e.target.value)}>
                {['short', 'medium', 'long'].map((item, index) => (<option value={item}>{item}</option>))}
              </Form.Select>
            </div>
            <div>
              <Form.Label htmlFor="contextInput" column={true}>Context</Form.Label>
              <Form.Control
                type="text"
                id="contextInput"
                value={context}
                onChange={e => setContext(e.target.value)}
              />
            </div>
            <button type="submit" disabled={!file} onClick={handleAnalyze}>
              {loading && <Spinner/>}
              Analyze
            </button>
            {result && (
              <div>
                <canvas
                  id="canvas"
                  style={{ maxWidth: '100%', display: 'block' }}
                />
                
                <div className="mt-3">
                  <h3>{result.title}</h3>
                  <p>{result.description}</p>
                  <p>{result.keywords.join(', ')}</p>
                  <p><strong>Objects on image:</strong> {result.objects.map(o => o.label).join(', ')}</p>
                  <button onClick={() => {
                    setResult(null);
                    setFile(null);
                    setPreview(null);
                  }}>New image</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}

export default App;
