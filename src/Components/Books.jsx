import React from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ReadList from './ReadList';
import WishList from './WishList';

const Books = () => {
  return (
    <div className='container mx-auto my-10' >

      <Tabs>
        <TabList>
          <Tab>Read List</Tab>
          <Tab>Wish List</Tab>
        </TabList>

        <TabPanel>
          <ReadList  />
        </TabPanel>

        <TabPanel>
         <WishList  />  
        </TabPanel>
      </Tabs>


    </div>
  );
};

export default Books;