import { List, Space, Typography } from 'antd'
import { CheckCircleOutlined } from '@ant-design/icons';
import { Outlet } from 'react-router-dom';

const {Text} = Typography

const AuthLayout = () => {

    const benefits = [
        "Truy cập miễn phí các khóa học cơ bản",
		"Tham gia cộng đồng học viên",
		"Nhận chứng chỉ hoàn thành khóa học",
		"Hỗ trợ từ giảng viên 24/7",
    ]
    return (
        <>
            <div className='min-h-screen bg-gradient-to-l from-blue-50  p-24  pl-32'>


                    <div className='flex justify-around items-center '>
                        <div className=' basis-6/10'>

                            <div className='flex'>

                                <img src="https://cdn.worldvectorlogo.com/logos/transformers-autobot.svg" alt="logo" className='w-20' />
                                <div className='pl-2'>
                                    <h3 className='text-4xl font-medium pb-2 '>CodeFarm</h3>
                                    <p className=' font-normal'>Nền tảng học lập trình hàng đầu</p>
                                </div>
                            </div>

                            <div className='mt-10'>
                                <div className='text-3xl font-sans'>Bắt đầu hành trình học lập trình của bạn</div>
                                <div className='pt-2'>Tham gia cùng hàng nghìn học viên đã thành công trong việc học lập trình   </div>
                            </div>


                            <div>
                                <List 
                                    dataSource={benefits}
                                    renderItem={(item) => (
                                        <List.Item>
                                            <Space>
                                                <CheckCircleOutlined/>
                                                    <Text className='text-black'>{item}</Text>
                                            </Space>

                                        </List.Item>

                                    )}
                                >

                                </List>

                            </div>

                            <div className=' bg-purple-600 rounded-2xl p-6 mt-4 text-white' >
                                    <h4 className='text-2xl'>Ưu đãi đặc biệt!</h4>
                                    <p>Đăng ký ngay hôm nay để nhận 30 ngày học thử miễn phí các khóa học premium</p>
                            </div>
                        </div>



                        {/* bên trái  */}
                        <div className='basis-4/10 m-10 '>
                        <Outlet/>
                        </div>
                    </div>
                </div>

        </>
    )
}

export default AuthLayout