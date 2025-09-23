import { cloneElement, isValidElement, ReactElement, ReactNode, useState } from "react";
import { IClass } from "../../../../common/types/Classes";
import { DatePicker, Form, Input, InputNumber, message, Modal, Select, Tag } from "antd";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createClass, updateClass } from "../../../../common/services/classServices";
import dayjs, { Dayjs } from "dayjs";
import { InfiniteSelect } from "../../../../component/common/InfiniteSelect";
import { Major } from "../../../../common/types/Major";
import { getAllMajors } from "../../../../common/services/majorServices";
import { Subject } from "../../../../common/types/Subject";
import { getAllSubjects } from "../../../../common/services/subjectService";
import { DayOfWeekEnum, RoomEnum } from "../../../../common/types";
import { convertShiftToTime, DayOfWeekLabels, shiftColors } from "../../../../common/utils/convertShift";
import { getAllUsers } from "../../../../common/services/userServices";
import User from "../../../../common/types/user";
import  viVN  from 'antd/es/date-picker/locale/vi_VN';

const FormClass = ({
  children,
  classEdit,
}: {
  children: ReactNode;
  classEdit?: IClass;
}) => {
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  const createClassMutation = useMutation({
    mutationFn: createClass,
    onSuccess: (data) => {
      message.success(data.message);
      queryClient.invalidateQueries({
        predicate: (query) => query.queryKey.includes("CLASSES"),
      });
      setOpen(false);
    },
    onError: (err) => {
      message.info(err.message);
    },
  });

  const updateClassMutation = useMutation({
    mutationFn: ({ id, body }: { id: string; body: Partial<IClass> }) =>
      updateClass(id, body),
    onSuccess: (data) => {
      message.success(data.message);
      queryClient.invalidateQueries({
        predicate: (query) => query.queryKey.includes("CLASSES"),
      });
      setOpen(false);
    },
    onError: (err) => {
      message.info(err.message);
    },
  });
  const handleAdd = () => {
    setOpen(true);
  };
  const handleEdit = () => {
    console.log(classEdit);
    form.setFieldsValue({
      name: classEdit?.name,
      majorId: classEdit?.majorId?._id,
      subjectId: classEdit?.subjectId?._id,
      totalSessions: classEdit?.totalSessions,
      maxStudents: classEdit?.maxStudents,
      room: classEdit?.room,
      shift: classEdit?.shift,
      teacherId: classEdit?.teacherId?._id,
      studentIds: classEdit?.studentIds,
      startDate: classEdit?.startDate ? dayjs(classEdit.startDate) : null,
      description: classEdit?.description || "",
      daysOfWeek: classEdit?.daysOfWeek,
    });
    setOpen(true);
  };

  const handleOk = async () => {
    if (createClassMutation.isPending || updateClassMutation.isPending) return;
    await form.validateFields().then((values) => {
      if (!classEdit) {
        const payload = {
          ...values,
          daysOfWeek: values.daysOfWeek.join(","),
          startDate: values.startDate.toISOString(),
        };
        createClassMutation.mutate(payload);
      }
      if (classEdit) {
        const { room, maxStudents, daysOfWeek, ...rest } = values;
        const payload = {
          ...rest,
          startDate: values.startDate.toISOString(),
          description: String(values.description),
        };

        updateClassMutation.mutate({
          id: classEdit?._id,
          body: payload,
        });
      }
    });
  };

  return (
    <>
      {isValidElement(children)
        ? cloneElement(children as ReactElement, {
            onClick: () => (classEdit ? handleEdit() : handleAdd()),
          })
        : children}
      <Modal
        title={classEdit ? "Cập nhật lớp học" : "Thêm lớp học"}
        open={open}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
        okText={classEdit ? "Cập nhật" : "Thêm mới"}
        cancelText="Hủy"
        destroyOnHidden
        confirmLoading={createClassMutation.isPending}
        afterClose={() => form.resetFields()}
        width={"60vw"}
        style={{
          maxWidth: "1000px",
          top: 20,
        }}
      >
        <Form form={form} layout="vertical" autoCorrect="off">
          <div
            style={{
              display: "flex",
              alignItems: "start",
              gap: 12,
              overflow: "hidden",
            }}
          >
            <div style={{ width: "50%" }}>
              <Form.Item
                label="Tên lớp học"
                name="name"
                rules={[
                  {
                    required: true,
                    message: "Tên lớp học không được để trống!",
                  },
                  {
                    min: 3,
                    message: "Tên lớp học phải có tối thiểu 3 ký tự!",
                  },
                  {
                    max: 50,
                    message: "Tên lớp học chỉ được nhập tối đa 50 ký tự!",
                  },
                ]}
              >
                <Input placeholder="Nhập tên lớp học" />
              </Form.Item>

              <Form.Item
                label="Chuyên ngành của lớp"
                name="majorId"
                rules={[
                  {
                    required: true,
                    message: "Vui lòng chọn chuyên ngành của lớp này!",
                  },
                ]}
              >
                <InfiniteSelect<Major>
                  fetchFn={(params) =>
                    getAllMajors({ isDeleted: false, ...params })
                  }
                  labelDataIndex={"name"}
                  valueDataIndex={"_id"}
                  placeholder="Chọn chuyên ngành"
                  queryKey={["major-select"]}
                />
              </Form.Item>
              <Form.Item
                label="Môn học của lớp"
                name="subjectId"
                rules={[
                  {
                    required: true,
                    message: "Vui lòng chọn môn học của lớp này!",
                  },
                ]}
              >
                <InfiniteSelect<Subject>
                  fetchFn={(params) =>
                    getAllSubjects({ isDeleted: false, ...params })
                  }
                  labelDataIndex={"name"}
                  valueDataIndex={"_id"}
                  placeholder="Chọn môn học"
                  queryKey={["subject-select"]}
                />
              </Form.Item>
              <Form.Item
                label="Tổng số buổi học của lớp"
                tooltip="Các buổi học sẽ tự sinh ra dựa trên tổng số buổi học và ngày học trong tuần"
                name="totalSessions"
                rules={[
                  {
                    required: true,
                    message: "Vui lòng nhập tổng buổi học của lớp này!",
                  },
                ]}
              >
                <InputNumber
                  min={1}
                  max={100}
                  style={{ width: "100%" }}
                  placeholder="Nhập số buổi học của lớp"
                />
              </Form.Item>
              <Form.Item
                label="Số sinh viên tối đa"
                tooltip={
                  classEdit
                    ? "Không thể thay đổi số lượng sinh viên khi cập nhật lớp học"
                    : "Giới hạn số sinh viên đăng ký cho lớp này"
                }
                name="maxStudents"
                rules={[
                  {
                    required: true,
                    message: "Vui lòng nhập sinh viên tối đa của lớp này!",
                  },
                ]}
              >
                <InputNumber
                  disabled={!!classEdit}
                  min={1}
                  max={100}
                  style={{ width: "100%" }}
                  placeholder="Nhập số sinh viên tối đa của lớp"
                />
              </Form.Item>
              <Form.Item
                label="Phòng học"
                name="room"
                tooltip={
                  classEdit
                    ? "Không thể thay đổi lớp học khi cập nhật lớp học"
                    : undefined
                }
                rules={[
                  {
                    required: true,
                    message: "Vui lòng phòng học của lớp này!",
                  },
                ]}
              >
                <Select disabled={!!classEdit} placeholder="Chọn phòng học">
                  {Object.values(RoomEnum).map((item) => (
                    <Select.Option key={item}>{item}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </div>
            <div style={{ width: "50%" }}>
              <Form.Item
                label="Ca học"
                name="shift"
                rules={[
                  {
                    required: true,
                    message: "Vui lòng chọn ca học của lớp này!",
                  },
                ]}
              >
                <Select placeholder="Chọn ca học">
                  {Object.keys(shiftColors).map((item) => (
                    <Select.Option key={item}>
                      <Tag color={shiftColors[item]}>Ca {item}</Tag>{" "}
                      {convertShiftToTime(item)}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item
                label="Ngày học trong tuần"
                name="daysOfWeek"
                rules={[
                  {
                    required: true,
                    message: "Vui lòng chọn ngày học trong tuần của lớp này!",
                  },
                ]}
                tooltip={
                  classEdit
                    ? "Không thể thay đổi ngày học trong tuần khi đang cập nhật"
                    : undefined
                }
              >
                <Select
                  allowClear
                  mode="multiple"
                  showSearch={false}
                  placeholder="Chọn ngày học trong tuần"
                  optionLabelProp="label"
                  disabled={!!classEdit}
                >
                  {[1, 2, 3, 4, 5, 6, 0].map((value) => (
                    <Select.Option
                      key={value}
                      value={value}
                      label={DayOfWeekLabels[value as DayOfWeekEnum]}
                    >
                      {DayOfWeekLabels[value as DayOfWeekEnum]}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item label="Giảng viên của lớp" name="teacherId">
                <InfiniteSelect<User>
                  fetchFn={(params) =>
                    getAllUsers({
                      role: "teacher",
                      isBlocked: false,
                      ...params,
                    })
                  }
                  labelDataIndex={(item) => (
                    <p style={{ margin: 0 }}>
                      {item.fullname} - {item.username}
                    </p>
                  )}
                  valueDataIndex={"_id"}
                  queryKey={["teacher-select"]}
                  placeholder="Chọn giảng viên"
                />
              </Form.Item>
              <Form.Item
                label={`Học viên của lớp ${
                  classEdit ? `( Tối đa ${classEdit.maxStudents} học viên)` : ""
                }`}
                name="studentIds"
                rules={[
                  {
                    validator: (_, value: any[]) => {
                      const maxStudents = form.getFieldValue("maxStudents");
                      if (!maxStudents) {
                        return Promise.reject(
                          new Error("Vui lòng nhập số sinh viên tối đa trước!")
                        );
                      }
                      if (!value || value.length <= maxStudents) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error(
                          `Số lượng học viên không được vượt quá ${maxStudents}`
                        )
                      );
                    },
                  },
                ]}
              >
                <InfiniteSelect<User>
                  mode={"multiple"}
                  fetchFn={(params) =>
                    getAllUsers({
                      role: "student",
                      isBlocked: false,
                      limit: "50",
                      ...params,
                    })
                  }
                  labelDataIndex={(item) => (
                    <p style={{ margin: 0 }}>
                      {item.studentId} - {item.fullname}
                    </p>
                  )}
                  valueDataIndex={"_id"}
                  queryKey={["student-select"]}
                  placeholder="Chọn học viên"
                  filterByManyFields="studentId"
                  maxTagCount={"responsive"}
                  selectAll={true}
                />
              </Form.Item>
              <Form.Item
                name="startDate"
                label="Ngày bắt đầu"
                rules={[
                  {
                    required: true,
                    message: "Vui lòng chọn ngày bắt đầu",
                  },
                ]}
              >
                <DatePicker
                  style={{ width: "100%" }}
                  locale={viVN}
                  placeholder="Chọn ngày bắt đầu"
                  disabledDate={(current: Dayjs) => {
                    return current && current.isBefore(dayjs().startOf("day"));
                  }}
                />
              </Form.Item>
            </div>
          </div>
          <Form.Item
            label="Mô tả lớp học (Tuỳ chọn)"
            name="description"
            rules={[
              {
                max: 200,
                message: "Mô tả lớp học chỉ được nhập tối đa 200 ký tự!",
              },
            ]}
          >
            <Input.TextArea
              placeholder="Nhập tên lớp học"
              autoSize={{ minRows: 3, maxRows: 6 }}
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default FormClass;
