import { FC } from 'react';
import { Outlet } from 'react-router-dom';
import './layout.scss';
import { Header, useMenuCountConf } from "../../headerV2";
import useUserInfoStore from "../../exportcomponents/src/header/store/store";
import { MainNavigation } from "../../menuV2";
import {useToast} from "../../headerV2/src/hooks/useToast.tsx";

const Layout: FC = () => {
    const menuCountConf = useMenuCountConf();

    return (
    <div className='layout'>
      <div id='placeholder_for_main_navigation'>
          <MainNavigation countConf={menuCountConf} />
      </div>
      <div className='layout__wrapper'>
        <div id='placeholder_for_header'>
            <Header
                toastContext={useToast()}
                user={useUserInfoStore.getState().userInfo}
            />
        </div>
        <main className='layout__main'>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
