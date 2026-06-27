'use client';

import React from 'react';
import { Tag } from '@/components/ui/Tag';
import { PROJECT_CATEGORIES } from '@/config/constants';
import type { ProjectCategory } from '@/types';
import { Flex } from '@/components/layout/Flex';

export interface ProjectFilterBarProps {
  activeCategory: ProjectCategory | 'All';
  onSelectCategory: (category: ProjectCategory | 'All') => void;
}

export function ProjectFilterBar({
  activeCategory,
  onSelectCategory,
}: ProjectFilterBarProps): React.JSX.Element {
  return (
    <Flex gap="sm" wrap className="mb-[var(--space-12)]" role="tablist" aria-label="Project domain categories">
      {PROJECT_CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        return (
          <Tag
            key={category}
            isActive={isActive}
            onClick={() => onSelectCategory(category as ProjectCategory | 'All')}
            role="tab"
            aria-selected={isActive}
            aria-controls="projects-grid"
          >
            {category}
          </Tag>
        );
      })}
    </Flex>
  );
}
