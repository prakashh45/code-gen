import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { Page, Button } from '../components/Shared';

function NotFound() {
  return (
    <Page className="not-found">
      <div className="container not-found__inner">
        <span className="not-found__code">404</span>
        <h1>This page does not exist</h1>
        <p>The link may be broken or the page may have moved.</p>
        <Button to="/" variant="primary">
          Back to Home <FiArrowRight />
        </Button>
      </div>
    </Page>
  );
}

export default NotFound;
