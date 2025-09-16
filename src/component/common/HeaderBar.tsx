import { Layout } from 'antd'
const {Header} = Layout;

interface HeaderBarProps {
    title?: string
}
const HeaderBar = ({title = "Quan tri he thong CodeFarm"}: HeaderBarProps) => {
  return (
    <div>
      <Header style={{
        background: "#fff",
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        boxShadow: "0 2px 8px #f0f1f2",
        minHeight: 64
      }}>
        <div style={{fontWeight: 600, fontSize: 24, color: "burlywood"}}>{title}</div>
      </Header>
    </div>
  )
}

export default HeaderBar
