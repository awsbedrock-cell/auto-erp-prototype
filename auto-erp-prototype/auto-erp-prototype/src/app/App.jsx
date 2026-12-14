import React, { useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Header } from './components/ui/Header'
import { erp, root } from './lib/dom'
import { strings } from './strings'

function Screen() {
  const location = useLocation()
  useLayoutEffect(() => { erp.render() }, [location])
  return <main id="view" tabIndex={-1} />
}

function App() {
  useLayoutEffect(() => { erp.bind() }, [])
  return <>
    <div id="app">
      <nav id="side" aria-label={strings.modules} />
      <div id="main">
        <Header roles={erp.roles} selectedRole={erp.role} />
        <Routes>
          {erp.routes.map(path => <Route key={path} path={path} element={<Screen />} />)}
          <Route path="*" element={<Screen />} />
        </Routes>
      </div>
    </div>
    <div id="drawer" /><div id="modal"><div className="box" /></div><div id="toasts" aria-live="polite" />
  </>
}
createRoot(root).render(<HashRouter><App /></HashRouter>)

