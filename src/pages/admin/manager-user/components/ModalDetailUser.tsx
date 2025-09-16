import React, { ReactNode, useState } from 'react'
import User from '../../../../common/types/user';
import { DescriptionsProps } from 'antd';

const ModalDetailUser = ({
    children,
    userInfo,
}: {
    children: ReactNode;
    userInfo: User;
}) => {

    const [isOpen, setIsOpen] = useState(false);

    const items: DescriptionsProps["items"] = [
        {
            
        }
    ]
  return (
    <div>
      
    </div>
  )
}

export default ModalDetailUser
