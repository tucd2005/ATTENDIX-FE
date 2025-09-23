import { Form, Input, message, Modal } from 'antd'
import React, { cloneElement, isValidElement, ReactElement, useState } from 'react'
import queryClient from '../../../../common/services/queryClient';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createSubject, updateSubject } from '../../../../common/services/subjectService';
import { Subject } from '../../../../common/types/Subject';

const FormSubject = ({children, subjectEdit} : {children: React.ReactNode, subjectEdit?:Subject}) => {
    const [modelOpen, setModalOpen] = useState(false)
    const [form] = Form.useForm()
    const queryClient = useQueryClient();

    const createMutation = useMutation({
        mutationFn: createSubject,
        onSuccess: () => {
          message.success("theem mon hoc thanh cong");
          queryClient.invalidateQueries({queryKey: ["subjects"]});
          setModalOpen(false);
          form.resetFields();
        },
        onError: () => message.error("them mon hoc that bai"),
    });

    const updateMutation = useMutation({
      mutationFn: ({id,payload} : {id: string; payload: Partial<Subject>}) => updateSubject(id, payload),
      onSuccess: () => {
        message.success("cap nhat mon hoc thanh cong");
        queryClient.invalidateQueries({queryKey: ["subjects"]});
        setModalOpen(false);
        form.resetFields()
      },
      onError: () => message.error("Cap nhat mon hoc that bai"),
    });

    const handleEdit = (subject: Subject) =>{
      setModalOpen(true);
      form.setFieldsValue(subject)
    }

    const handleAdd = () => {
      setModalOpen(true)
    };

    const handleOk = () => {
      form.validateFields().then((values) => {
        if(subjectEdit){
          console.log("update");
          updateMutation.mutate({id: subjectEdit._id, payload:values});
        } else{
          console.log("create");
          createMutation.mutate(values)
        }
      })
    }
  return (
    <>
      {isValidElement(children) 
        ? cloneElement(children as ReactElement, {
          onClick: () => (subjectEdit? handleEdit(subjectEdit):handleAdd()),
        }) 
        :children
      }

      <Modal 
        title={subjectEdit ? "cap nhaat mon hoc" : "them mon hoc"}
        open={modelOpen}
        onOk={handleOk}
        onCancel={() => {
          setModalOpen(false);
          form.resetFields()
        }}

        okText={subjectEdit ? "cap nhat" : "them moi"}
        cancelText="huy"
      >
        <Form form={form} layout='vertical' initialValues={{name: "", englishName: "", descriptions: ""}}>
            <Form.Item label="ten mon hoc" name="name" rules={[{
              required: true,message: "vui lkong nhjap ten mon hoc"
            }]}>
              <Input placeholder='vd: toan cao cap'/>
            </Form.Item>
            <Form.Item
						label="Tên tiếng Anh"
						name="englishName"
						rules={[{ required: true, message: "Vui lòng nhập tên tiếng Anh" }]}
					>
						<Input placeholder="VD: Advanced Mathematics" />
					</Form.Item>
					<Form.Item label="Mô tả" name="description">
						<Input.TextArea placeholder="Nhập mô tả môn học (tùy chọn)" rows={3} />
					</Form.Item>
        </Form>

      </Modal>
    </>
  )
}

export default FormSubject
