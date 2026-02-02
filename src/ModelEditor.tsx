import React, {
  useState,
  useImperativeHandle,
  forwardRef,
  useRef,
  useEffect,
  type ChangeEvent,
} from 'react';



export type ParamType = 'string'; 

export interface Param {

  id: number;
  name: string;
  type: ParamType;
}


export interface ParamValue {
  paramId: number;
  value: string;
}


export interface Model {
  paramValues: ParamValue[];
}


export interface ModelEditorHandle {
  getModel: () => Model;
}

/**
 * Пропсы основного компонента редактора.
 */
export interface ModelEditorProps {
  params: Param[];
  initialModel?: Model;
}

interface StringParamInputProps {
  param: Param;
  value: string;
  onChange: (value: string) => void;
}

const StringParamInput: React.FC<StringParamInputProps> = ({
  param,
  value,
  onChange,
}) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        marginBottom: 8,
      }}
    >
      <label
        style={{
          width: 140,
          textAlign: 'right',
          marginRight: 16,
          fontSize: 18,
        }}
      >
        {param.name}
      </label>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        style={{
          padding: 4,
          minWidth: 200,
          boxSizing: 'border-box',
        }}
      />
    </div>
  );
};


type ParamEditorProps = {
  param: Param;
  value: string;
  onChange: (value: string) => void;
};

type ParamEditorComponent = React.ComponentType<ParamEditorProps>;

const paramEditors: Record<ParamType, ParamEditorComponent> = {
  string: StringParamInput,
  
};


export const ModelEditor = forwardRef<ModelEditorHandle, ModelEditorProps>(
  ({ params, initialModel }, ref) => {
    type ValuesState = Record<number, string>;

    const [values, setValues] = useState<ValuesState>(() => {
      const result: ValuesState = {};
      params.forEach((p) => {
        const fromInitial = initialModel?.paramValues.find(
          (v) => v.paramId === p.id
        )?.value;

        result[p.id] = fromInitial ?? '';
      });
      return result;
    });

    const valuesRef = useRef<ValuesState>({});

    useEffect(() => {
      valuesRef.current = values;
    }, [values]);

    
    useImperativeHandle(
      ref,
      (): ModelEditorHandle => ({
        getModel: () => ({
          paramValues: params.map((p) => ({
            paramId: p.id,
            value: valuesRef.current[p.id] ?? '',
          })),
        }),
      }),
      [params]
    );

    const handleParamChange = (paramId: number, value: string) => {
      setValues((prev) => ({
        ...prev,
        [paramId]: value,
      }));
    };

    return (
      <div>
        {params.map((param) => {
          const Editor = paramEditors[param.type];

          if (!Editor) {
            return (
              <div key={param.id} style={{ marginBottom: 12, color: 'red' }}>
                Неизвестный тип параметра: {param.type}
              </div>
            );
          }

          const value = values[param.id] ?? '';

          return (
            <Editor
              key={param.id}
              param={param}
              value={value}
              onChange={(val) => handleParamChange(param.id, val)}
            />
          );
        })}
      </div>
    );
  }
);

