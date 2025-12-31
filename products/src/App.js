import React from 'react';

const ProductsApp = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Products Application</h2>
      <div style={{ marginTop: '20px' }}>
        <h3>产品列表</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ padding: '10px', margin: '5px 0', backgroundColor: '#f0f0f0', borderRadius: '5px' }}>
            <strong>产品 1</strong> - 价格: ¥99
          </li>
          <li style={{ padding: '10px', margin: '5px 0', backgroundColor: '#f0f0f0', borderRadius: '5px' }}>
            <strong>产品 2</strong> - 价格: ¥199
          </li>
          <li style={{ padding: '10px', margin: '5px 0', backgroundColor: '#f0f0f0', borderRadius: '5px' }}>
            <strong>产品 3</strong> - 价格: ¥299
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ProductsApp;

