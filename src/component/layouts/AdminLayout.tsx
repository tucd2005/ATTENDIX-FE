import { Layout, MenuProps, theme } from 'antd'
import SiderMenu from '../common/SideBarMenu';
import { Link, useLocation } from 'react-router-dom';
import { ApartmentOutlined, BookOutlined, TeamOutlined, UserOutlined } from '@ant-design/icons';
import { useEffect, useMemo } from 'react';
import HeaderBar from '../common/HeaderBar';
import BreadcrumbNav from './../common/BreadcrumbNav';
import ContentWrapper from '../common/ContentWrapper';

const adminMenu = [
    {
		key: "/super-admin/users",
		icon: <TeamOutlined />,
		label: <Link to="/super-admin/users?page=1&limit=5">Quản lý người dùng</Link>,
	},
	{
		key: "/super-admin/majors",
		icon: <ApartmentOutlined />,
		label: <Link to="/super-admin/majors?page=1&limit=5">Quản lý chuyên ngành</Link>,
	},
	{
		key: "/super-admin/subjects",
		icon: <BookOutlined />,
		label: <Link to="/super-admin/subjects?page=1&limit=5">Quản lý môn học</Link>,
	},
	{
		key: "/super-admin/classes",
		icon: <UserOutlined />,
		label: <Link to="/super-admin/classes">Quản lý lớp học</Link>,
	},
] 

const getBreadcrumb = (pathname: string) => {
    const map: Record<string, string> = {
        "/super-admin/users": "Người dùng",
		"/super-admin/majors": "Chuyên ngành",
		"/super-admin/subjects": "Môn học",
		"/super-admin/classes": "Lớp học",
    }; 
    const paths = pathname.split("/").filter(Boolean);
    const crumbs = [
        { path: "/super-admin", label: "Dashboard" },
		...(paths[1]
			? [
					{
						path: `/super-admin/${paths[1]}`,
						label: map[`/super-admin/${paths[1]}`] || paths[1],
					},
			  ]
			: []),
    ]; 
    return crumbs;
}


const AdminLayout = () => {
    const location = useLocation();
    const {
        token: {colorBgContainer}, 
    } = theme.useToken();

    const selectedKeys = useMemo(() => {
        const match = adminMenu.find((item) => location.pathname.startsWith(item.key));
        return match ? [match.key] : [];
    }, [location.pathname]);

    const breadcrumbs = getBreadcrumb(location.pathname);

    useEffect(()=> {
        document.title = "Admin DashBoard | code farm"
    }, [])
  return (
    <div>
      <Layout style={{minHeight: "100vh"}}>
        <SiderMenu menuItems = {adminMenu} selectedKeys={selectedKeys} logoText='CodeFarm aDMIN' />
        <Layout style={{minHeight: "100vh", background: colorBgContainer}}>
            <HeaderBar/>
            <div>
                <BreadcrumbNav items={breadcrumbs}/>
                <ContentWrapper bgColor={colorBgContainer}/>
            </div>
        </Layout>

      </Layout>
    </div>
  )
}

export default AdminLayout
