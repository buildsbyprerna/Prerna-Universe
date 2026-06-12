import { Component, type ReactNode } from 'react'

interface Props { children: ReactNode }
interface State { hasError: boolean }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }
  static getDerivedStateFromError() { return { hasError: true } }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ width:'100vw',height:'100vh',background:'#040307',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',cursor:'default' }}>
          <div style={{ width:6,height:6,borderRadius:'50%',background:'#c9a84c',boxShadow:'0 0 12px #c9a84c',marginBottom:'1.5rem' }}/>
          <p style={{ fontFamily:'"IM Fell English",serif',fontStyle:'italic',color:'rgba(245,237,216,0.6)',fontSize:'1.1rem' }}>
            The universe blinked.
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{ marginTop:'1.5rem',background:'none',border:'1px solid rgba(201,168,76,0.3)',color:'rgba(201,168,76,0.5)',fontFamily:'"Cormorant Garamond",serif',fontSize:11,letterSpacing:'0.4em',textTransform:'uppercase',padding:'9px 24px',borderRadius:2,cursor:'pointer' }}
          >Look again</button>
        </div>
      )
    }
    return this.props.children
  }
}