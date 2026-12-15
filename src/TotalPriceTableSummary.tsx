import { Table } from 'antd';
import { useQuery } from '@tanstack/react-query'
import './App.css'
import type { ListDetails } from './types.ts'
import { getListDetails } from './api.ts'

export default function TotalPriceTableSummary() {
    const query = useQuery({
        queryKey: ['listdetails'],
        queryFn: () => {
            return getListDetails();
        }
    });

    if (query.error) {
        console.log(query.error);
    }

    const formatTotal = (details: ListDetails | undefined): string => {
        return `${details?.totalprice ?? 'Calculating ...'}`;
    };
    const formatAlertMsg = (details: ListDetails | undefined): string => {
        if (!details) {
            return 'Calculating ...';
        } else if (details && details.totalprice <= details.spendingLimit) {
            return '(total price is within spending limit)';
        }
        return '(WARNING: total price is greater than spending limit)';
    }

    return (
        <Table.Summary.Row>
            <Table.Summary.Cell index={0}>Total</Table.Summary.Cell>
            <Table.Summary.Cell index={1} >{formatTotal(query.data)}</Table.Summary.Cell>
            <Table.Summary.Cell index={2} colSpan={2}>{formatAlertMsg(query.data)}</Table.Summary.Cell>
        </Table.Summary.Row>
    );
}

