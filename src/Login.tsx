import type { FormProps } from 'antd';
import { Button, Checkbox, Form, Input } from 'antd';
import { postLogin } from './api.ts';
import type { User } from './types.ts';

type FieldType = {
    username?: string;
    password?: string;
    remember?: string;
};

interface LoginProps {
    loginSuccessHandler: (user: User) => void
}

const Login = ({ loginSuccessHandler }: LoginProps) => {

    const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
        const fetchData = async () => {
            if (values.username && values.password) {
                const user = await postLogin(values.username, values.password)

                console.log('onFinish user. user.id an user.username:', user.id, user.username)

                loginSuccessHandler(user)
            }
        }

        fetchData();

        console.log('onFinish Exit:', values)
    };

    const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
        console.log('onFinish Failed:', errorInfo)
    };

    return (
        <Form
            name="basic"
            labelCol={{ span: 8 }}
            wrapperCol={{ span: 16 }}
            style={{ maxWidth: 600 }}
            initialValues={{ remember: true }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
        >
            <Form.Item<FieldType>
                label="Username"
                name="username"
                rules={[{ required: true, message: 'Please input your username!' }]}
            >
                <Input />
            </Form.Item>

            <Form.Item<FieldType>
                label="Password"
                name="password"
                rules={[{ required: true, message: 'Please input your password!' }]}
            >
                <Input.Password />
            </Form.Item>

            <Form.Item<FieldType> name="remember" valuePropName="checked" label={null}>
                <Checkbox>Remember me</Checkbox>
            </Form.Item>

            <Form.Item label={null}>
                <Button type="primary" htmlType="submit">
                    Submit
                </Button>
            </Form.Item>
        </Form>
    )
}

export default Login