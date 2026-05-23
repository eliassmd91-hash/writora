'use client';

import React, { useState } from 'react';
import { Button } from '@/components/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/Card';
import { Input } from '@/components/Input';
import { SectionTitle, SectionBadge } from '@/components/SectionTitle';
import { Mail, AlertCircle, CheckCircle } from 'lucide-react';

export function ComponentShowcase() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-900 p-8">
      <div className="mx-auto max-w-4xl space-y-12">
        {/* Button Components */}
        <section>
          <SectionTitle
            title="Button Components"
            subtitle="Reusable button variants with loading states"
            accent
            badge={<SectionBadge variant="primary">4 Variants</SectionBadge>}
          />
          <div className="grid grid-cols-2 gap-4 rounded-lg border border-slate-700 bg-slate-900/50 p-6">
            <Button variant="primary">Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="tertiary">Tertiary Button</Button>
            <Button
              variant="danger"
              onClick={() => {
                setIsLoading(true);
                setTimeout(() => setIsLoading(false), 2000);
              }}
              isLoading={isLoading}
            >
              Delete Action
            </Button>
            <Button variant="ghost" size="sm">
              Ghost Small
            </Button>
            <Button variant="primary" size="lg" fullWidth>
              Full Width Button
            </Button>
          </div>
        </section>

        {/* Card Components */}
        <section>
          <SectionTitle
            title="Card Components"
            subtitle="Flexible card layouts with compositional structure"
            accent
            badge={<SectionBadge variant="primary">Composable</SectionBadge>}
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card hover>
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
                <CardDescription>Hover over this card to see the effect</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300">This is a standard card with hover effects enabled.</p>
              </CardContent>
            </Card>

            <Card highlighted interactive>
              <CardHeader>
                <CardTitle>Highlighted Card</CardTitle>
                <CardDescription>This card has a blue accent</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300">Perfect for featured content or important information.</p>
              </CardContent>
            </Card>

            <Card hover>
              <CardHeader>
                <CardTitle>Card with Footer</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300">This card demonstrates the footer component.</p>
              </CardContent>
              <CardFooter>
                <Button variant="secondary" size="sm">
                  Cancel
                </Button>
                <Button variant="primary" size="sm">
                  Confirm
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Stats Card</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-400">Total Users</p>
                    <p className="text-3xl font-bold text-slate-50">2,543</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Input Components */}
        <section>
          <SectionTitle
            title="Input Components"
            subtitle="Form inputs with validation states"
            accent
            badge={<SectionBadge variant="primary">3 States</SectionBadge>}
          />
          <div className="space-y-6 rounded-lg border border-slate-700 bg-slate-900/50 p-6">
            <Input
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              icon={<Mail className="h-4 w-4" />}
              helperText="We'll never share your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              helperText="Must be at least 8 characters"
              variant="default"
            />

            <Input
              label="Success Example"
              type="text"
              placeholder="This is valid"
              variant="success"
              defaultValue="Valid input"
            />

            <Input
              label="Error Example"
              type="text"
              placeholder="This has an error"
              variant="error"
              error="This field is required"
              defaultValue="Invalid"
            />

            <Input
              label="Disabled Input"
              type="text"
              placeholder="This field is disabled"
              disabled
              defaultValue="Disabled"
            />
          </div>
        </section>

        {/* SectionTitle Components */}
        <section>
          <SectionTitle
            title="SectionTitle Components"
            subtitle="Section headers with various styles"
            accent
            badge={<SectionBadge variant="primary">Flexible</SectionBadge>}
          />

          <div className="space-y-8 rounded-lg border border-slate-700 bg-slate-900/50 p-6">
            <div>
              <SectionTitle
                size="lg"
                align="left"
                title="Large Left-Aligned Title"
                subtitle="This is a subtitle that provides additional context"
              />
            </div>

            <div>
              <SectionTitle
                size="md"
                align="center"
                title="Medium Center-Aligned Title"
                subtitle="Perfect for feature sections"
                badge={<SectionBadge variant="success">Recommended</SectionBadge>}
              />
            </div>

            <div>
              <SectionTitle
                size="sm"
                align="right"
                title="Small Right-Aligned Title"
                subtitle="Useful for subsections"
              />
            </div>

            <div>
              <SectionTitle
                size="xl"
                align="center"
                title="Gradient Accent Title"
                subtitle="With gradient text effect"
                accent
                badge={<SectionBadge variant="primary">New</SectionBadge>}
              />
            </div>
          </div>
        </section>

        {/* Usage Badges */}
        <section>
          <SectionTitle
            title="Badge Variants"
            subtitle="Complementary badges for highlighting information"
          />
          <div className="flex flex-wrap gap-3 rounded-lg border border-slate-700 bg-slate-900/50 p-6">
            <SectionBadge variant="default">Default</SectionBadge>
            <SectionBadge variant="primary">Primary</SectionBadge>
            <SectionBadge variant="success">Success</SectionBadge>
            <SectionBadge variant="warning">Warning</SectionBadge>
            <SectionBadge variant="danger">Danger</SectionBadge>
          </div>
        </section>
      </div>
    </div>
  );
}
