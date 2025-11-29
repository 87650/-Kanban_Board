import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { Card } from './Card';
import { AddCard } from './AddCard';
import { Column as ColumnType, Card as CardType } from '../types';
import styled from 'styled-components';

const ColumnContainer = styled.div<{ isOver?: boolean }>`
  min-width: 300px;
  background: white;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: ${(props) => (props.isOver ? '2px dashed #667eea' : 'none')};
`;

const ColumnHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid #e0e0e0;
`;

const ColumnTitle = styled.h2`
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #333;
`;

const DeleteButton = styled.button`
  background: #ff4444;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 6px 12px;
  cursor: pointer;
  font-size: 12px;
  transition: background 0.2s;

  &:hover {
    background: #cc0000;
  }
`;

const CardsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 100px;
`;

interface ColumnProps {
  column: ColumnType;
  onAddCard: (columnId: string, title: string, description: string) => void;
  onDeleteColumn: (columnId: string) => void;
  onCardClick: (card: CardType) => void;
  onDeleteCard: (cardId: string) => void;
}

export const Column: React.FC<ColumnProps> = ({
  column,
  onAddCard,
  onDeleteColumn,
  onCardClick,
  onDeleteCard,
}) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <ColumnContainer
      ref={setNodeRef}
      isOver={isOver}
    >
      <ColumnHeader>
        <ColumnTitle>{column.title}</ColumnTitle>
        <DeleteButton onClick={() => onDeleteColumn(column.id)}>
          Удалить
        </DeleteButton>
      </ColumnHeader>
      <CardsList>
        {column.cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={() => onCardClick(card)}
            onDelete={onDeleteCard}
          />
        ))}
      </CardsList>
      <AddCard columnId={column.id} onAdd={onAddCard} />
    </ColumnContainer>
  );
};

