import React, { Component } from 'react'

export default class App extends Component {
  constructor(){
    super();
    this.state={data:{
      name:"akki",
      role:"scrolling reels",
      bio:"self respect is most important",
      Status:[{label:"Posts", value:"84"},
        {label:"Followers", value:"2.5k"},
        {label:"Following", value:"170"}]
    }};
  }
  render() {{
    const{data} = this.state;
    const BASEURL = import.meta.env.BASE_URL;
    return (
      <div>
        <h1>Welcome</h1>
        <h2>hello web sir</h2>
        <div className='app'>
                <div className='profile'>
                    <img src={BASEURL+"Akki.png"} alt='Akki.png' />
                    <div className='info'>
                        <legend className='name'>{data.name}</legend>
                        <legend className='role'>{data.role}</legend>
                        <legend className='bio'>{data.bio}</legend>
                        <button className='follow'>Follow</button>
                        <button className='message'>Message</button>
                    </div>
                </div>
                <div className='status'>
                    {data.Status.map((d)=>(
                        <div className='info'>
                            <legend className='value'>{d.value}</legend>
                            <legend className='label'>{d.label.toUpperCase()}</legend>
                        </div>
                    ))}
                </div>
            </div>

      </div>
    )
  }
}
}
