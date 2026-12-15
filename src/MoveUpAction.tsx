import { Button } from 'antd';
import { UpCircleOutlined } from '@ant-design/icons';
import { useMutation, useQueryClient } from '@tanstack/react-query'
import './App.css'
import { moveItemUp } from './api'

type MoveUpActionProps = {
    id: string;
};

export default function MoveUpAction({ id }: MoveUpActionProps) {
    const queryClient = useQueryClient();

    const moveUpMutation = useMutation({
        mutationFn: (id: string) => moveItemUp(id),
        onSuccess: (id) => {
            console.log('Item moved up:', id);
            queryClient.invalidateQueries({ queryKey: ["items"] });
            queryClient.invalidateQueries({ queryKey: ["listdetails"] });
        },
        onError: (error) => {
            console.error('Error moving item up:', error);
        },
    });

    const onClick = (id: undefined | string) => {
        if (!id) {
            console.log('id is undefined');
            return;
        }
        moveUpMutation.mutate(id ?? '');
    };

    return (
        <Button type="link" onClick={() => onClick(id)}>
            <UpCircleOutlined />
        </Button>
    );
}
