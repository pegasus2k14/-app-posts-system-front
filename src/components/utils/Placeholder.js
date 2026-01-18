import React from 'react'
import "placeholder-loading/dist/css/placeholder-loading.min.css";

export default function Placeholder() {
    return (
        <div className='columns is-centered'>
            <div className='column is-10'>
                <div class="ph-item">
                    <div class="ph-col-12">
                        <div class="ph-picture"></div>
                        <div class="ph-row"></div>
                    </div>
                    <div class="ph-col-12">
                        <div class="ph-picture"></div>
                        <div class="ph-row"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}
