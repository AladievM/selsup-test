import React, { useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { ModelEditor } from './ModelEditor';
import type { ModelEditorHandle, Param, Model } from './ModelEditor';

const params: Param[] = [
  { id: 1, name: 'Назначение', type: 'string' },
  { id: 2, name: 'Длина', type: 'string' },
];

const initialModel: Model = {
  paramValues: [
    { paramId: 1, value: 'повседневное' },
    { paramId: 2, value: 'макси' },
  ],
};

const App: React.FC = () => {
  const editorRef = useRef<ModelEditorHandle | null>(null);

  const handleShowModel = () => {
    const model = editorRef.current?.getModel();
    alert(JSON.stringify(model, null, 2));
    console.log('Текущее model:', model);
  };

  return (
    <div style={{ padding: 16 }}>
      <div style={{ marginBottom: 12 }}>
        Пример как должен выглядеть редактор для указанных моделей:
      </div>
      <ModelEditor ref={editorRef} params={params} initialModel={initialModel} />
      <button onClick={handleShowModel} style={{ marginTop: 16 }}>
        Показать model
      </button>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);