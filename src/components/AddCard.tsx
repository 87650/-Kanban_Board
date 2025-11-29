import React, { useState } from 'react';
import styled from 'styled-components';

const AddCardButton = styled.button`
  width: 100%;
  padding: 10px;
  background: #f5f5f5;
  border: none;
  border-radius: 4px;
  color: #666;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
  margin-top: 8px;

  &:hover {
    background: #e0e0e0;
  }
`;

const FormContainer = styled.div`
  margin-top: 8px;
  padding: 12px;
  background: #f9f9f9;
  border-radius: 4px;
`;

const Input = styled.input`
  width: 100%;
  padding: 8px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 14px;
  margin-bottom: 8px;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 8px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 14px;
  margin-bottom: 8px;
  resize: vertical;
  min-height: 60px;
  box-sizing: border-box;
  font-family: inherit;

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
  padding: 8px;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  background: ${(props) => (props.primary ? '#667eea' : '#e0e0e0')};
  color: ${(props) => (props.primary ? 'white' : '#333')};

  &:hover {
    background: ${(props) => (props.primary ? '#5568d3' : '#d0d0d0')};
  }
`;

interface AddCardProps {
  columnId: string;
  onAdd: (columnId: string, title: string, description: string) => void;
}

export const AddCard: React.FC<AddCardProps> = ({ columnId, onAdd }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(columnId, title.trim(), description.trim());
      setTitle('');
      setDescription('');
      setIsFormOpen(false);
    }
  };

  if (isFormOpen) {
    return (
      <FormContainer>
        <form onSubmit={handleSubmit}>
          <Input
            type="text"
            placeholder="Название задачи"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <TextArea
            placeholder="Описание (необязательно)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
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
    <AddCardButton onClick={() => setIsFormOpen(true)}>
      + Добавить карточку
    </AddCardButton>
  );
};

