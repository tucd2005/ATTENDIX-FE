import { ArrowRightOutlined, BookOutlined, LockOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { useMutation } from '@tanstack/react-query';
import { Alert, Button, Card, Form, Input, message, Space, Typography } from 'antd'
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../../../services';
import { RegisterFormData, registerSchema } from '../../../common/schemas/authSchemas';
import { RoleEnum } from '../../../common/types';
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from 'react-hook-form';


const {Title, Text} = Typography;

const RegisterPage = () => {

    const navigate = useNavigate();
    const {mutate, isPending, error} = useMutation({
        mutationFn: registerUser,
        onSuccess: () => {
            message.success("Ddang ki thanh cong ! vui long dang nhao");
            navigate("/login");
        },
        onError: (err: any) => {
            message.error(err?.message || " Dang ki that bai . vui long thu lai sau")
        },
    })

    const {
        control, 
        handleSubmit, 
        formState: {errors},
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            email: "",
            password: "",
            confirmPassword: "",
            phoneNumber: "",
            fullname: "",
            username: ""
        },
    });

    const onSubmit = (data: RegisterFormData) => {
        mutate({
            role: RoleEnum.STUDENT,
            email: data.email,
            password: data.password,
            fullname: data.fullname,
            username: data.username,
            phone: data.phoneNumber || undefined,
        });
    }
  return (
    <div>
        <Card 
            title= { 
                <div style={{ textAlign: "center" , padding: 24}} >

                    <div style={{
                        width: 160,
                        height: 64,
                        borderRadius: 16, 
                        display: "flex",
                        alignItems: "center",
                        margin: "0 auto",
                        marginBottom: 6, 
                        marginTop: 16
                    }}>

                    <img src="https://blog.logomyway.com/wp-content/uploads/2021/08/transformer-logo.jpg" alt="CodeFarm Logo" 
                        style={{ width: "100" , marginTop: 30}}
                    />
                    </div>

                    <Title level={3} style={{marginTop: 50, color: "#1f1f1f"}}>
                        Tao tai khoan
                    </Title>
                    <Text style={{ color: "#595959"}}>dien thong tin de bat dau nhap hoc</Text>
                </div>
                }
                style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.15)", borderRadius: 8}}
        >
            <Form layout='vertical' onFinish={handleSubmit(onSubmit)} style={{padding: "24px"}}>
                <Form.Item 
                    label={
                        <Text strong style={{ color: "#434343"}}>
                            Ho va ten
                        </Text>
                    }
                    validateStatus={errors.fullname ? "error" : ""}
                    help={errors.fullname?.message}
                >
                    <Controller
						name="fullname"
						control={control}
						render={({ field }) => (
							<Input
								prefix={<BookOutlined style={{ color: "#bfbfbf" }} />}
								placeholder="Nhập họ và tên"
								{...field}
								style={{ height: 40 }}
							/>
						)}
					/>
                </Form.Item>

                <Form.Item 
                    label={
                        <Text strong style={{color: "#434343"}}>
                            Email
                        </Text>
                    }
                    validateStatus={errors.email ? "error" : ""}
                    help={errors.email?.message}
                >
                        <Controller 
                            name="email"
                            control={control}
                            render={({field}) => (
                                <Input  
                                    prefix={<MailOutlined style={{color: "#bfbfbf"}}/>}
                                    placeholder='nhapj em mai ;'
                                    {...field}
                                    style={{ height: 40}}
                                />
                            )}
                        />
                </Form.Item>

                <Form.Item
                    label={
                        <Text strong style={{color: "#434343"}}>
                            ten dang nhap
                        </Text>
                    }
                    validateStatus={errors.username ? "error" : ""}
                    help={errors.username?.message}
                >
                    <Controller 
                        name="username"
                        control={control}
                        render={({field}) => (
                            <Input prefix={<BookOutlined style={{color: "#bfbfbf"}}/>}
                                placeholder='Nhap ten dang nhap'
                                {...field}
                                style={{height: 40}}
                            />
                        )}
                    />
                </Form.Item>

                <Form.Item
                    label={
                        <Space>
                            <Text strong style={{color: "#434343"}}>
                                So dien thoai (phone number)
                            </Text>
                            <Text style={{ color: "#8c8c8c"}}>(tuyf chonj (option))</Text>
                        </Space>
                    }
                    validateStatus={errors.phoneNumber ? "error" : ""}
                    help={errors.phoneNumber?.message}
                >
                    <Controller  
                        name='phoneNumber'
                        control={control}
                        render={({field}) => (
                            <Input prefix={<PhoneOutlined style={{color : "#bfbfbf"}}/>}
                                placeholder='00 123 456 789'
                                {...field}
                                style={{height: 40}}
                            />
                        )}
                    />

                </Form.Item>


                <Form.Item
                    label={
                        <Space>
                            <Text strong style={{color: "#434343"}}>
                                Mat khau
                            </Text>
                        </Space>
                    }
                    validateStatus={errors.password ? "error" : ""}
                    help={errors.password?.message}
                >
                    <Controller  
                        name='password'
                        control={control}
                        render={({field}) => (
                            <Input.Password prefix={<LockOutlined style={{color : "#bfbfbf"}}/>}
                            placeholder="Tối thiểu 8 ký tự"
                                {...field}
                                style={{height: 40}}
                            />
                        )}
                    />

                </Form.Item>
                <Form.Item
                    label={
                        <Space>
                            <Text strong style={{color: "#434343"}}>
                            Xác nhận mật khẩu

                            </Text>
                        </Space>
                    }
                    validateStatus={errors.confirmPassword ? "error" : ""}
                    help={errors.confirmPassword?.message}
                >
                    <Controller  
                        name='confirmPassword'
                        control={control}
                        render={({field}) => (
                            <Input.Password prefix={<LockOutlined style={{color : "#bfbfbf"}}/>}
                                placeholder='00 123 456 789'
                                {...field}
                                style={{height: 40}}
                            />
                        )}
                    />
                </Form.Item>
                        {error && <Alert message={error.message} type="error" showIcon style={{marginBottom: 24}} /> }

                        <Form.Item>
					<Button
						type="primary"
						htmlType="submit"
						loading={isPending}
						block
						style={{
							height: 40,
							background: "blue",
							border: "none",
						}}
					>
						{isPending ? (
							"Đang xử lý..."
						) : (
							<Space>
								Tạo tài khoản
								<ArrowRightOutlined />
							</Space>
						)}
					</Button>
				</Form.Item>

				<div style={{ textAlign: "center", marginBottom: 16 }}>
					<Text style={{ color: "#595959" }}>
						Đã có tài khoản?{" "}
						<Link to="/login" style={{ color: "#1890ff", fontWeight: 500 }}>
							Đăng nhập ngay
						</Link>
					</Text>
				</div>

				<div style={{ textAlign: "center", fontSize: 12, color: "#8c8c8c" }}>
					<Text>Bằng việc đăng ký, bạn đồng ý với</Text>
					<div style={{ marginTop: 4 }}>
						<Space>
							<Link to="/terms" style={{ color: "#1890ff" }}>
								Điều khoản sử dụng
							</Link>
							<Text>và</Text>
							<Link to="/privacy" style={{ color: "#1890ff" }}>
								Chính sách bảo mật
							</Link>
						</Space>
					</div>
				</div>
			</Form>
		</Card>
    </div>
  )
}

export default RegisterPage