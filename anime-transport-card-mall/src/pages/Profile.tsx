import { useState } from 'react'
import { useUserStore } from '../store/user'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { useToast } from '../components/Toast'

export default function Profile() {
  const { user, login, logout, addresses, addAddress, setDefaultAddress, updateAddress, removeAddress } = useUserStore()
  const [params] = useSearchParams()
  const nav = useNavigate()
  const { show } = useToast()
  const [nickname, setNickname] = useState('')
  const [email, setEmail] = useState('')
  const [uphone, setUphone] = useState('')
  const [receiver, setReceiver] = useState('')
  const [phone, setPhone] = useState('')
  const [detail, setDetail] = useState('')
  const [editing, setEditing] = useState<string | undefined>(undefined)
  return (
    <div className="max-w-md mx-auto">
      {!user ? (
        <div className="card p-6">
          <div className="title">登录/注册</div>
          <input value={nickname} onChange={e=>setNickname(e.target.value)} placeholder="昵称" className="border rounded-xl px-3 py-2 w-full mt-4" />
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="邮箱（可选）" className="border rounded-xl px-3 py-2 w-full mt-2" />
          <input value={uphone} onChange={e=>setUphone(e.target.value)} placeholder="手机号（可选）" className="border rounded-xl px-3 py-2 w-full mt-2" />
          <button className="btn btn-primary w-full mt-4" onClick={()=>{
            if (!nickname.trim()) { show('请输入昵称'); return }
            if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { show('邮箱格式不正确'); return }
            if (uphone && !/^\d{6,15}$/.test(uphone)) { show('手机号格式不正确'); return }
            login(nickname.trim(), email || undefined, uphone || undefined)
            show('登录成功')
            const ret = params.get('return')
            if (ret) nav(ret)
          }}>开始使用</button>
        </div>
      ) : (
        <div className="card p-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-purple-500" />
            <div>
              <div className="title">{user.nickname}</div>
              <div className="text-gray-900">VIP等级：{user.vipLevel}</div>
              <div className="text-gray-900">累计消费：¥{(user.totalSpent||0).toFixed(2)}</div>
              {user.email && <div className="text-gray-900">邮箱：{user.email}</div>}
              {user.phone && <div className="text-gray-900">手机号：{user.phone}</div>}
            </div>
          </div>
          <button className="btn btn-sky w-full mt-4" onClick={logout}>退出登录</button>
          <div className="title mt-6">收货地址</div>
          <div className="grid gap-2 mt-2">
            {addresses.map(a => (
              <div key={a.id} className="card p-3">
                <div className="font-semibold text-gray-900">{a.receiver} {a.phone}</div>
                <div className="text-gray-900">{a.detail}</div>
                <div className="mt-2 flex gap-2">
                  <button className="btn btn-sky" onClick={()=>setDefaultAddress(a.id)}>{a.default?'默认地址':'设为默认'}</button>
                  <button className="btn btn-primary" onClick={()=>{ setReceiver(a.receiver); setPhone(a.phone); setDetail(a.detail); setEditing(a.id) }}>编辑</button>
                  <button className="btn btn-primary" onClick={()=>removeAddress(a.id)}>删除</button>
                </div>
                {editing===a.id && (
                  <div className="mt-2 grid gap-2">
                    <input value={receiver} onChange={e=>setReceiver(e.target.value)} placeholder="收件人" className="border rounded-xl px-3 py-2" />
                    <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="手机号" className="border rounded-xl px-3 py-2" />
                    <input value={detail} onChange={e=>setDetail(e.target.value)} placeholder="详细地址" className="border rounded-xl px-3 py-2" />
                    <div className="flex gap-2">
                      <button className="btn btn-sky" onClick={()=>{ updateAddress(a.id, { receiver, phone, detail }); setEditing(undefined); setReceiver(''); setPhone(''); setDetail('') }}>保存</button>
                      <button className="btn btn-primary" onClick={()=>{ setEditing(undefined); setReceiver(''); setPhone(''); setDetail('') }}>取消</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-2">
            <input value={receiver} onChange={e=>setReceiver(e.target.value)} placeholder="收件人" className="border rounded-xl px-3 py-2" />
            <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="手机号" className="border rounded-xl px-3 py-2" />
            <input value={detail} onChange={e=>setDetail(e.target.value)} placeholder="详细地址" className="border rounded-xl px-3 py-2" />
            <button className="btn btn-primary" onClick={()=>{ if(receiver && phone && detail) addAddress({ id: Date.now().toString(), receiver, phone, detail }); setReceiver(''); setPhone(''); setDetail('') }}>添加地址</button>
          </div>
        </div>
      )}
    </div>
  )
}