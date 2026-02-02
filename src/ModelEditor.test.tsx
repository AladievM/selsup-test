import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { ModelEditor } from './ModelEditor';
import type { ModelEditorHandle, Model, Param } from './ModelEditor';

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

describe('ModelEditor', () => {
  test('отображает поля по params (лейблы и инпуты)', () => {
    render(<ModelEditor params={params} initialModel={initialModel} />);

    // Проверяем лейблы по тексту
    expect(screen.getByText('Назначение')).toBeTruthy();
    expect(screen.getByText('Длина')).toBeTruthy();

    // И что есть два текстовых поля (по количеству params)
    const inputs = screen.getAllByRole('textbox');
    expect(inputs).toHaveLength(2);
  });

  test('корректно инициализируется из model.paramValues', () => {
    render(<ModelEditor params={params} initialModel={initialModel} />);

    const [purposeInput, lengthInput] =
      screen.getAllByRole('textbox') as HTMLInputElement[];

    expect(purposeInput.value).toBe('повседневное');
    expect(lengthInput.value).toBe('макси');
  });

  test('getModel возвращает модель с корректной структурой после изменений', () => {
    const ref = React.createRef<ModelEditorHandle>();

    render(<ModelEditor ref={ref} params={params} initialModel={initialModel} />);

    const [purposeInput, lengthInput] =
      screen.getAllByRole('textbox') as HTMLInputElement[];

    fireEvent.change(purposeInput, { target: { value: 'деловое' } });
    fireEvent.change(lengthInput, { target: { value: 'мини' } });

    const model = ref.current?.getModel();

    expect(model).toBeTruthy();
    expect(model?.paramValues).toHaveLength(params.length);
    expect(model?.paramValues.map((v) => v.paramId)).toEqual(
      params.map((p) => p.id),
    );
  });
});