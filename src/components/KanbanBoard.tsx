import React, { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Column } from './Column';
import { AddColumn } from './AddColumn';
import { CardModal } from './CardModal';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Column as ColumnType, Card } from '../types';
import styled from 'styled-components';

const BoardContainer = styled.div`
  display: flex;
  gap: 20px;
  padding: 20px;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  overflow-x: auto;
`;

export const KanbanBoard: React.FC = () => {
  const [columns, setColumns] = useLocalStorage<ColumnType[]>('kanban-columns', [
    { id: '1', title: 'To Do', cards: [] },
    { id: '2', title: 'In Progress', cards: [] },
    { id: '3', title: 'Done', cards: [] },
  ]);

  const [activeCard, setActiveCard] = useState<Card | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const card = findCardById(active.id as string);
    setActiveCard(card);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCard(null);

    if (!over) return;

    const activeCard = findCardById(active.id as string);
    if (!activeCard) {
      // Возможно, перетаскивается колонка, а не карточка
      return;
    }

    const activeColumn = findColumnByCardId(active.id as string);
    if (!activeColumn) return;

    // Проверяем, перетаскивается ли карточка на другую карточку или на колонку
    const overCard = findCardById(over.id as string);
    const overColumn = overCard 
      ? findColumnByCardId(over.id as string)
      : findColumnById(over.id as string);

    if (!overColumn) return;

    if (activeColumn.id === overColumn.id) {
      // Перемещение внутри одной колонки
      const newCards = Array.from(activeColumn.cards);
      const oldIndex = newCards.findIndex((card) => card.id === active.id);
      
      let newIndex: number;
      if (overCard) {
        // Перетаскиваем на другую карточку
        newIndex = newCards.findIndex((card) => card.id === over.id);
        if (newIndex > oldIndex) {
          newIndex += 1;
        }
      } else {
        // Перетаскиваем на колонку (в конец)
        newIndex = newCards.length;
      }

      newCards.splice(oldIndex, 1);
      newCards.splice(newIndex, 0, activeCard);

      setColumns((prev) =>
        prev.map((col) =>
          col.id === activeColumn.id ? { ...col, cards: newCards } : col
        )
      );
    } else {
      // Перемещение между колонками
      const newCards = Array.from(overColumn.cards);
      let newIndex: number;
      
      if (overCard) {
        // Перетаскиваем на карточку в другой колонке
        newIndex = newCards.findIndex((card) => card.id === over.id);
      } else {
        // Перетаскиваем на колонку (в конец)
        newIndex = newCards.length;
      }

      const updatedCard = { ...activeCard, columnId: overColumn.id };
      newCards.splice(newIndex, 0, updatedCard);

      setColumns((prev) =>
        prev.map((col) => {
          if (col.id === activeColumn.id) {
            return {
              ...col,
              cards: col.cards.filter((card) => card.id !== active.id),
            };
          }
          if (col.id === overColumn.id) {
            return {
              ...col,
              cards: newCards,
            };
          }
          return col;
        })
      );
    }
  };

  const findCardById = (id: string): Card | null => {
    for (const column of columns) {
      const card = column.cards.find((c) => c.id === id);
      if (card) return card;
    }
    return null;
  };

  const findColumnByCardId = (cardId: string): ColumnType | null => {
    return columns.find((col) => col.cards.some((card) => card.id === cardId)) || null;
  };

  const findColumnById = (id: string): ColumnType | null => {
    return columns.find((col) => col.id === id) || null;
  };

  const addColumn = (title: string) => {
    const newColumn: ColumnType = {
      id: Date.now().toString(),
      title,
      cards: [],
    };
    setColumns((prev) => [...prev, newColumn]);
  };

  const deleteColumn = (columnId: string) => {
    setColumns((prev) => prev.filter((col) => col.id !== columnId));
  };

  const addCard = (columnId: string, title: string, description: string) => {
    const newCard: Card = {
      id: Date.now().toString(),
      title,
      description,
      columnId,
    };
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId ? { ...col, cards: [...col.cards, newCard] } : col
      )
    );
  };

  const updateCard = (cardId: string, title: string, description: string) => {
    setColumns((prev) =>
      prev.map((col) => ({
        ...col,
        cards: col.cards.map((card) =>
          card.id === cardId ? { ...card, title, description } : card
        ),
      }))
    );
  };

  const deleteCard = (cardId: string) => {
    setColumns((prev) =>
      prev.map((col) => ({
        ...col,
        cards: col.cards.filter((card) => card.id !== cardId),
      }))
    );
  };

  const openCardModal = (card: Card) => {
    setActiveCard(card);
    setIsModalOpen(true);
  };

  const closeCardModal = () => {
    setIsModalOpen(false);
    setActiveCard(null);
  };

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <BoardContainer>
          {columns.map((column) => (
            <SortableContext
              key={column.id}
              items={column.cards.map((card) => card.id)}
              strategy={verticalListSortingStrategy}
            >
              <Column
                column={column}
                onAddCard={addCard}
                onDeleteColumn={deleteColumn}
                onCardClick={openCardModal}
                onDeleteCard={deleteCard}
              />
            </SortableContext>
          ))}
          <AddColumn onAdd={addColumn} />
        </BoardContainer>
      </DndContext>
      {isModalOpen && activeCard && (
        <CardModal
          card={activeCard}
          onClose={closeCardModal}
          onUpdate={updateCard}
          onDelete={deleteCard}
        />
      )}
    </>
  );
};

