import type {
    ReactNode,
    TableHTMLAttributes,
} from "react";

import "./DataTable.css";

export interface DataTableProps
    extends TableHTMLAttributes<HTMLTableElement> {
    children: ReactNode;
    empty?: boolean;
    emptyState?: ReactNode;
    footer?: ReactNode;
    toolbar?: ReactNode;
    toolbarClassName?: string;
    className?: string;
    wrapperClassName?: string;
}

export default function DataTable({
    children,
    empty = false,
    emptyState,
    footer,
    toolbar,
    toolbarClassName = "",
    className = "",
    wrapperClassName = "",
    ...tableProps
}: DataTableProps) {
    return (
        <div className="ui-data-table-container">
            {toolbar && (
                <div
                    className={`ui-data-table-toolbar ${toolbarClassName}`.trim()}
                >
                    {toolbar}
                </div>
            )}

            <div
                className={`ui-data-table-wrap ${wrapperClassName}`.trim()}
            >
                <table
                    className={`ui-data-table ${className}`.trim()}
                    {...tableProps}
                >
                    {children}
                </table>

                {empty && emptyState && (
                    <div className="ui-data-table-empty">
                        {emptyState}
                    </div>
                )}
            </div>

            {footer && (
                <div className="ui-data-table-footer">
                    {footer}
                </div>
            )}
        </div>
    );
}