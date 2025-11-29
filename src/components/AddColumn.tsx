import React, { useState } from 'react';
import styled from 'styled-components';

const AddColumnContainer = styled.div`
  min-width: 300px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px dashed rgba(255, 255, 255, 0.5);

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

const AddButton = styled.button`
  background: white;
  color: #667eea;
  border: none;
  border-radius: 4px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
`;

const FormContainer = styled.div`
  background: white;
  border-radius: 8px;
  padding: 20px;
  min-width: 300px;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 4px;
  font-size: 16px;
  margin-bottom: 12px;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 8px;
`;

const Button = styled.button<{ primary?: boolean }>`
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  background: ${(props) => (props.primary ? '#667eea' : '#e0e0e0')};
  color: ${(props) => (props.primary ? 'white' : '#333')};

  &:hover {
    background: ${(props) => (props.primary ? '#5568d3' : '#d0d0d0')};
  }
`;

interface AddColumnProps {
  onAdd: (title: string) => void;
}

export const AddColumn: React.FC<AddColumnProps> = ({ onAdd }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim());
      setTitle('');
      setIsFormOpen(false);
    }
  };

  if (isFormOpen) {
    return (
      <FormContainer>
        <form onSubmit={handleSubmit}>
          <Input
            type="text"
            placeholder="Название колонки"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <ButtonGroup>
            <Button type="submit" primary>
              Добавить
            </Button>
            <Button type="button" onClick={() => setIsFormOpen(false)}>
              Отмена
            </Button>
          </ButtonGroup>
        </form>
      </FormContainer>
    );
  }

  return (
    <AddColumnContainer onClick={() => setIsFormOpen(true)}>
      <AddButton>+ Добавить колонку</AddButton>
    </AddColumnContainer>
  );
};

