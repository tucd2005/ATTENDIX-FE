import React from 'react';
import { Button, Form, Input } from 'antd';
import { useMutation } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';

type FieldType = {
    newPassword?: string;
    confirmPassword?: string;
};


const ResetPassword: React.FC = () => {

    const [form] = Form.useForm<FieldType>();
    const  {token} = useParams<{token: string}>();
    const navigate = useNavigate()


    const  mutation = useMutation({
        mutationFn: async(newPassword: string) => {
            const data = await resetPasswordService({ resetToken: token!, newPassword})
        }
    })
    
    
    return(
        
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
        label="New Password"
        name="newPassword"
        rules={[{ required: true, message: 'Please input your new password!' }]}
        >
      <Input.Password />
    </Form.Item>

    <Form.Item<FieldType>
        label="Confirm Password"
        name="confirmPassword"
        rules={[{ required: true, message: 'Please confirm your password!' }]}
        >
      <Input.Password />
    </Form.Item>


    <Form.Item label={null}>
      <Button type="primary" htmlType="submit">
        Submit
      </Button>
    </Form.Item>
  </Form>
);
}


export default ResetPassword;