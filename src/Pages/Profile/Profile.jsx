import React from 'react';

  import profile_img from '../../../public/profile/avatar.jpg.png'

const Profile = () => {
    const NavLink = ({ children, active = false }) => {
        const baseClasses = "flex items-center justify-between w-full p-3 rounded-md text-left";
        const activeClasses = "primary_bg_color text-white";
        const inactiveClasses = "bg-white text-gray-800 hover:bg-gray-50 shadow-sm border border-gray-200";

        return (
            <button className={`${baseClasses} ${active ? activeClasses : inactiveClasses}`}>
                <span>{children}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
            </button>
        );
    };

    const FormInput = ({ label, id, value, required = false, optional = false }) => (
        <div>
            <label htmlFor={id} className="form_label">
                {label}
                {required && <span className="text-red-500"> *</span>}
                {optional && <span className="text-gray-400"> (Optional)</span>}
            </label>
            <input
                type="text"
                id={id}
                defaultValue={value}
                className="form_input"
            />
        </div>
    );

    return (
        <div className="common_padding py-5">


        <div className="section_heading mb-4">
          <p className="heading_text">
            home / page / <span className="font-semibold ">profile</span>
          </p>
        </div>
 

            <div className="bg-white shadow-md border border-gray-100  h-[679px] p-6 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="lg:col-span-1">
                        <div className="bg-[#FAFAFA] h-[619px] w-[254px] p-6 rounded-[10px] border border-gray-200 flex flex-col items-center justify-start text-left">
                            <div className="w-[214px] h-[220px] rounded-full bg-gray-200 mb-4 flex items-center justify-center">
                                <img
                                    src={profile_img}
                                    alt="Profile Avatar"
                                    className="w-full h-full object-cover rounded-[10px]"
                                />
                            </div>

                            <h2 className="text-xl font-bold text-start text-gray-900">Mark Cole</h2><br />
                            <p className="text-gray-500 font-normal text-left text-sm">swoo@gmail.com</p>



                            <div className="w-full mt-6 space-y-3">
                                <NavLink className='h-[51px]' active={true}>Account info</NavLink>
                                <NavLink>My order</NavLink>
                                <NavLink>My address  </NavLink>
                                <NavLink>Change password</NavLink>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <h1 className="text-2xl font-bold text-gray-900 mb-6">Account Info</h1>
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FormInput label="First Name" id="firstName" value="Mark" required />
                                <FormInput label="Last Name" id="lastName" value="Cole" required />
                            </div>

                            <FormInput label="Email Address" id="email" value="swoo@gmail.com" required />
                            <FormInput label="Phone Number" id="phone" value="+1 0231 4554 452" optional />

                            <div>
                                <button
                                    type="submit"
                                    className="primary_btn"
                                >
                                    SAVE
                                </button>
                            </div>
                        </form>
                    </div>

                </div>
            </div>

        </div>

    );
};

export default Profile;