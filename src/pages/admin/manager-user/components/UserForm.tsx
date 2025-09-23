import { Form, Input, message, Modal, Select } from 'antd'
import { cloneElement, isValidElement, ReactElement, ReactNode, useState } from 'react'
import User from '../../../../common/types/user';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createUser, updateUserRole } from '../../../../common/services/userServices';
import { InfiniteSelect } from '../../../../component/common/InfiniteSelect';
import { getAllMajors } from '../../../../common/services/majorServices';
import { Major } from '../../../../common/types/Major';
// import { Major } from '../../../../common/types/Major';

const {Option} = Select;

interface UserFormProps {
  children : ReactNode;
    userEdit?: User
}
const UserForm = ({children, userEdit}: UserFormProps) => {
    const [open, setOpen] = useState(false)
    const [form] = Form.useForm();
    const queryClient = useQueryClient();

    const createMutation = useMutation({
        mutationFn: createUser,
        onSuccess: () => {
            message.success("them nguoi dung thanh cong");
            queryClient.invalidateQueries({ queryKey: ["users"]});
            setOpen(false)
        },
        onError: (err) => {
            message.error(err.message)
        },
    });

    const updateRoleMutation = useMutation({
        mutationFn: ({id, payload} : {id: string; payload: Partial<User>}) => updateUserRole(id,payload),

        onSuccess: () => {
            message.success("cap nhat vai tro thanh cong");
            queryClient.invalidateQueries({ queryKey: ["users"]});
            setOpen(false);

        }, 
        onError: (err) => {
            message.error(err.message)
        }
    });

    const handleOk = () => {
        form.validateFields().then((values) => {
            if(userEdit) {
                updateRoleMutation.mutate({ id: userEdit._id, payload: values});
            } else {
                createMutation.mutate(values);
            }
        })
    }

    const handleEdit = (user: User) => {
        setOpen(true);
        form.setFieldsValue({role: user.role})
    }

    const handleAdd = () => {
        setOpen(true);
        form.resetFields()
    }
    const selectedRole = Form.useWatch("role", form);


  return (
    <>
        {isValidElement(children) ? cloneElement(children as ReactElement, {
            onClick: () => (userEdit ? handleEdit(userEdit): handleAdd())
        }) 
    :children}

    <Modal 
        title= {userEdit ? "cap nhat vai tro" : "them nguoi dung"}
        open= {open}
        onCancel={() => setOpen(false)}
        onOk = {handleOk}
        okText= {userEdit ? "cap nhat" : "them moi"}
        cancelText = "huy"
        destroyOnHidden
    >
 <Form form={form} layout="vertical">
            <Form.Item
            label="Vai trò"
            name="role"
            rules={[{ required: true, message: "Vui lòng chọn vai trò" }]}
          >
            <Select placeholder="Chọn vai trò của người dùng">
              <Option value="teacher">Giảng viên</Option>
              <Option value="student">Học sinh</Option>
              <Option value="superAdmin">Quản trị viên</Option>
            </Select>
          </Form.Item>

          {selectedRole === "student" && !userEdit && (
            <Form.Item
              label="Chuyên ngành"
              name="majorId"
              rules={[
                { required: true, message: "Vui lòng chọn chuyên ngành" },
              ]}
            >
              <InfiniteSelect<Major>
                labelDataIndex="name"
                valueDataIndex="_id"
                placeholder="Chọn chuyên ngành"
                placement="bottomLeft"
                queryKey={["majors"]}
                fetchFn={(params)=> getAllMajors({isDeleted: false, ...params})}
              />
            </Form.Item>
          )}
          {!userEdit && (
            <>
              <Form.Item
                label="Họ tên"
                name="fullname"
                rules={[{ required: true, message: "Vui lòng nhập họ tên" }]}
              >
                <Input placeholder="VD: Nguyễn Minh Hoàng" />
              </Form.Item>
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  {
                    required: true,
                    message: "Vui lòng nhập email",
                    type: "email",
                  },
                ]}
              >
                <Input placeholder="VD: nguyen.hoang@example.com" />
              </Form.Item>
              <Form.Item
                label="Số điện thoại"
                name="phone"
                rules={[
                  {
                    required: true,
                    message: "Vui lòng nhập số điện thoại",
                  },
                  {
                    pattern:
                      /^(0|\+84)(3[2-9]|5[6|8|9]|7[0|6-9]|8[1-9]|9[0-9])[0-9]{7}$/,
                    message: "Số điện thoại không hợp lệ",
                  },
                ]}
              >
                <Input placeholder="VD: 0383144530" />
              </Form.Item>
            </>
          )}
        </Form>
    </Modal>
    </>
  )
}

export default UserForm
