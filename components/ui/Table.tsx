"use client";

import React from "react";
import { Table as AntTable, TableProps, ConfigProvider } from "antd";

export interface CustomTableProps<RecordType> extends TableProps<RecordType> { }

export function Table<RecordType extends object>(props: CustomTableProps<RecordType>) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#2563eb', // blue-600
          colorBgContainer: 'transparent',
          colorText: 'inherit',
        },
        components: {
          Table: {
            headerBg: 'transparent',
            colorBgContainer: 'transparent',
            rowHoverBg: 'rgba(148, 163, 184, 0.1)', // slate-400 with 10% opacity works for both light/dark
            borderColor: 'rgba(148, 163, 184, 0.2)', // translucent borders
            headerColor: 'inherit',
          }
        }
      }}
    >
      <AntTable {...props} className="osteocheck-custom-table" />
    </ConfigProvider>
  );
}
