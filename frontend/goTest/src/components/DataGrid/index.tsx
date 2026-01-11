'use client';

import React, { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { Box } from "@chakra-ui/react";
import {
  AllCommunityModule,
  ModuleRegistry
} from "ag-grid-community";
import type { ColDef } from "ag-grid-community";

ModuleRegistry.registerModules([AllCommunityModule]);

interface CommonDataGridProps<TData> {
  rowData: TData[];
  columnDefs: ColDef<TData>[];
  height?: string;
  width?: string;
  rowSelection?: "single" | "multiple";
  onGridReady?: (params: any) => void;
  defaultColDef?: ColDef<TData>;
  themeClass?: string;
}

const CommonDataGrid = <TData,>({
  rowData,
  columnDefs,
  height = "400px",
  width = "100%",
  rowSelection = "single",
  onGridReady,
  defaultColDef,
  themeClass = "ag-theme-alpine-dark",
}: CommonDataGridProps<TData>) => {

  const mergedDefaultColDef = useMemo<ColDef>(() => {
    return {
      sortable: true,
      filter: true,
      resizable: true,
      flex: 1,
      minWidth: 100,
      ...defaultColDef,
    };
  }, [defaultColDef]);

  const gridStyle = useMemo(() => ({
    height,
    width,

    "--ag-background-color": "transparent",
    "--ag-header-background-color": "rgba(0,0,0,0)",
    "--ag-row-background-color": "transparent",
    "--ag-odd-row-background-color": "rgba(255, 255, 255, 0.02)",

    "--ag-foreground-color": "#FFFFFF",
    "--ag-header-foreground-color": "#87888C",
    "--ag-secondary-foreground-color": "#CBD5E0",

    "--ag-border-color": "transparent",
    "--ag-row-border-color": "rgba(255, 255, 255, 0.1)",

  } as React.CSSProperties), [height, width]);

  return (
    <Box
      className={themeClass}
      style={gridStyle}
      sx={{
        "& .ag-header-cell-label": {
           color: "#87888C !important", 
           fontWeight: "500"
        },
        "& .ag-header-icon": {
           color: "#87888C !important"
        },

        "& ::-webkit-scrollbar": {
          height: "12px",
          width: "12px",
        },
        "& ::-webkit-scrollbar-track": {
          background: "#1D1E26",
        },
        "& ::-webkit-scrollbar-thumb": {
          background: "#4A5568",
          borderRadius: "6px",
        },
        "& ::-webkit-scrollbar-thumb:hover": {
          background: "#718096",
        },
      }}
    >
      <AgGridReact<TData>
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={mergedDefaultColDef}
        rowSelection={rowSelection}
        onGridReady={onGridReady}
        animateRows={true}
      />
    </Box>
  );
};

export default CommonDataGrid;